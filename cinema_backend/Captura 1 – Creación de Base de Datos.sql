Captura 1 – Creación de Base de Datos
Mostrar en terminal el comando de creación de la base de datos y el resultado exitoso.

TAL CUAL LA GUIA 

Captura 2 – Creación de Usuario y Asignación de Permisos
Mostrar los comandos utilizados para crear el usuario y asignar permisos mínimos
necesarios.

TAL CUAL LA GUIA 


Captura 3 – Conexión con el Usuario Creado
Mostrar conexión exitosa mediante psql y listado de bases de datos.


psql -U cinema_user -d cinema_db
Password:
cinema_db=>

\l


Captura 4 – Tablas Generadas por Migración
Mostrar el listado de tablas creadas mediante migraciones (comando \dt).

\dt


Captura 5 – Estructura de Tablas
Mostrar la estructura detallada de las dos tablas principales (comando \d nombre_tabla),
donde se evidencien tipos de datos.

\d cinema_funciones
\d cinema_reservas


Captura 6 – Creación de Índice
Mostrar el comando de creación del índice y la verificación de su existencia.

VALE CON CUAQUIER VALOR SIEMPRE Y CUANDO EXISTA EN LAS TABLAS 

CREATE INDEX idx_reservas_created_at
ON cinema_reservas (created_at);

\di
resultado idx_reservas_status

Captura 7 – Creación de Vista
Mostrar el comando de creación de la vista

CREATE OR REPLACE VIEW vw_reservas_activas AS
SELECT 
    r.customer_name,
    r.seats,
    r.status,
    f.movie_title,
    f.room,
    f.price
FROM cinema_reservas r
INNER JOIN cinema_funciones f 
ON r.show_id_id = f.id
WHERE r.status = 'ACTIVO';


SELECT * FROM vw_reservas_activas;

Captura 8 – Función o Trigger
Mostrar la creación y prueba funcional de la función o trigger implementado.

CREATE OR REPLACE FUNCTION fn_validar_seats()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.seats IS NULL OR NEW.seats <= 0 THEN
        RAISE EXCEPTION 'No se permiten asientos en 0 o negativos';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


PASO 3 — Crear el TRIGGER
CREATE OR REPLACE TRIGGER trg_validar_seats
BEFORE INSERT ON cinema_reservas
FOR EACH ROW
EXECUTE FUNCTION fn_validar_seats();


Debe salir:

CREATE TRIGGER

🔹 PASO 4 — Prueba que funciona (inserción válida)
INSERT INTO cinema_reservas 
(customer_name, seats, created_at, show_id_id, status)
VALUES 
('Fernando', 2, NOW(), 1, 'ACTIVO');


Debe salir:

INSERT 0 1

🔹 PASO 5 — Prueba que falle (esto demuestra que funciona)
INSERT INTO cinema_reservas 
(customer_name, seats, created_at, show_id_id, status)
VALUES 
('Pedro', 0, NOW(), 1, 'ACTIVO');


Debe salir algo como:

ERROR: No se permiten asientos en 0 o negativos





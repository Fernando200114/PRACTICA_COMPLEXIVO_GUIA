🔹 Paso 1 – Entrar a Mongo

En terminal:

mongosh

🔹 Paso 2 – Crear / usar base de datos
use cinema_logs


Debe aparecer:

switched to db cinema_logs


🎯 Esa es la evidencia.

📌 Captura 10 – Creación de Usuario

⚠️ Debes estar en cinema_logs

db.createUser({
  user: "mongo_backend_user",
  pwd: "exa_2026_ute",
  roles: [
    { role: "readWrite", db: "cinema_logs" }
  ]
})


Debe responder:

Successfully added user

📌 Captura 11 – Colecciones + Inserción
🔹 Ver colecciones
show collections


(Si no hay ninguna, no mostrará nada aún)

🔹 Insertar documento de prueba
db.events.insertOne({
  movie_title: "Batman",
  referencia_id: 1,
  created_at: new Date(),
  status: "ACTIVO"
})


Debe salir:

acknowledged: true

🔹 Verificar colección creada
show collections


Ahora debe aparecer:

events

📌 Captura 12 – Crear Índice
🔹 Crear índice sobre referencia_id
db.events.createIndex({ referencia_id: 1 })


Debe mostrar algo como:

referencia_id_1

🔹 Verificar índice
db.events.getIndexes()


Debe aparecer el índice creado.

📌 Captura 13 – Consulta por Identificador

Como en PostgreSQL tienes id = 1, aquí consultas:

db.events.find({ referencia_id: 1 })


Debe mostrar el documento insertado.

📌 Captura 14 – Consulta por Rango de Fechas
db.events.find({
  created_at: {
    $gte: ISODate("2025-01-01T00:00:00Z"),
    $lte: ISODate("2026-12-31T23:59:59Z")
  }
})
import { http } from "./http";

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Funciones = {
  id: number;
  movie_title: string;
  room: string;
  price: number;
  available_seats: number;
};

// LISTAR todas las funciones
export async function listFuncionesApi() {
  const { data } = await http.get<Paginated<Funciones>>("/api/funciones/");
  return data; // { count, next, previous, results }
}

// CREAR una función (todos los campos obligatorios excepto id)
export async function createFuncionesApi(payload: Omit<Funciones, "id">) {
  const { data } = await http.post<Funciones>("/api/funciones/", payload);
  return data;
}

// ACTUALIZAR una función por id (puedes enviar solo los campos a cambiar)
export async function updateFuncionesApi(
  id: number,
  payload: Partial<Omit<Funciones, "id">>
) {
  const { data } = await http.put<Funciones>(`/api/funciones/${id}/`, payload);
  return data;
}

// ELIMINAR una función por id
export async function deleteFuncionesApi(id: number) {
  await http.delete(`/api/funciones/${id}/`);
}

import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Reservas = {
  id: number;
  show_id: number;
  customer_name?: string;
  seats: number;
  status: string;
  // created_at?: string;
};

export async function listReservasPublicApi() {
  const { data } = await http.get<Paginated<Reservas>>("/api/reservas/");
  return data; // { ... , results: [] }
}

export async function listReservasAdminApi() {
  const { data } = await http.get<Paginated<Reservas>>("/api/reservas/");
  return data;
}

export async function createReservasApi(payload: Omit<Reservas, "id">) {
  const { data } = await http.post<Reservas>("/api/reservas/", payload);
  return data;
}

export async function updateReservasApi(id: number, payload: Partial<Reservas>) {
  const { data } = await http.put<Reservas>(`/api/reservas/${id}/`, payload);
  return data;
}

export async function deleteReservasApi(id: number) {
  await http.delete(`/api/reservas/${id}/`);
}
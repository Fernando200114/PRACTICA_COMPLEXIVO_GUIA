import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Funciones, listFuncionesApi, createFuncionesApi, updateFuncionesApi, deleteFuncionesApi } from "../api/funciones.api";

export default function AdminFuncionessPage() {
  const [items, setItems] = useState<Funciones[]>([]);
  const [movieTitle, setMovieTitle] = useState("");
  const [room, setRoom] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [availableSeats, setAvailableSeats] = useState<number>(0);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  // Cargar datos
  const load = async () => {
    try {
      setError("");
      const data = await listFuncionesApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar Funciones. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  // Guardar o actualizar
  const save = async () => {
    try {
      setError("");

      // Validaciones básicas
      if (!movieTitle.trim()) return setError("Título requerido");
      if (!room.trim()) return setError("Sala requerida");
      if (price <= 0) return setError("Precio debe ser mayor a 0");
      if (availableSeats <= 0) return setError("Asientos deben ser mayor a 0");

      const payload = {
        movie_title: movieTitle.trim(),
        room: room.trim(),
        price,
        available_seats: availableSeats,
      };

      if (editId) await updateFuncionesApi(editId, payload);
      else await createFuncionesApi(payload);

      // Limpiar formulario
      setMovieTitle("");
      setRoom("");
      setPrice(0);
      setAvailableSeats(0);
      setEditId(null);

      await load();
    } catch {
      setError("No se pudo guardar Funciones. ¿Token admin?");
    }
  };

  // Preparar edición
  const startEdit = (m: Funciones) => {
    setEditId(m.id);
    setMovieTitle(m.movie_title);
    setRoom(m.room);
    setPrice(m.price);
    setAvailableSeats(m.available_seats);
  };

  // Eliminar
  const remove = async (id: number) => {
    try {
      setError("");
      await deleteFuncionesApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar Funciones. ¿Reservas asociadas? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Funciones (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="Título Película" value={movieTitle} onChange={(e) => setMovieTitle(e.target.value)} fullWidth />
          <TextField label="Sala" value={room} onChange={(e) => setRoom(e.target.value)} fullWidth />
          <TextField label="Precio" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} fullWidth />
          <TextField label="Asientos disponibles" type="number" value={availableSeats} onChange={(e) => setAvailableSeats(Number(e.target.value))} fullWidth />

          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          <Button variant="outlined" onClick={() => {
            setMovieTitle(""); setRoom(""); setPrice(0); setAvailableSeats(0); setEditId(null);
          }}>Limpiar</Button>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Título</TableCell>
              <TableCell>Sala</TableCell>
              <TableCell>Precio</TableCell>
              <TableCell>Asientos</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((m) => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.movie_title}</TableCell>
                <TableCell>{m.room}</TableCell>
                <TableCell>{m.price}</TableCell>
                <TableCell>{m.available_seats}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(m)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(m.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

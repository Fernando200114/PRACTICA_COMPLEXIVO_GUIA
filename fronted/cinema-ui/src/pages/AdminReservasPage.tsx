import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Funciones, listFuncionesApi } from "../api/funciones.api";
import { type Reservas, listReservasAdminApi, createReservasApi, updateReservasApi, deleteReservasApi } from "../api/reservas.api";

export default function AdminReservasPage() {
  const [items, setItems] = useState<Reservas[]>([]);
  const [funcionesList, setFuncionesList] = useState<Funciones[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [funcionId, setFuncionId] = useState<number>(0);
  const [customerName, setCustomerName] = useState("");
  const [seats, setSeats] = useState(1);
  const [status, setStatus] = useState("reservado");

  // No es necesario lo genera automaticamente   const [created_at, setCreatedAt] = useState<string | undefined>("");


  const load = async () => {
    try {
      setError("");
      const data = await listReservasAdminApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar reservas. ¿Token admin?");
    }
  };

  const loadFunciones = async () => {
    try {
      const data = await listFuncionesApi();
      setFuncionesList(data.results);
      if (!funcionId && data.results.length > 0) setFuncionId(data.results[0].id);
    } catch { }
  };

  useEffect(() => { load(); loadFunciones(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!funcionId) return setError("Seleccione una función");
      if (!customerName.trim()) return setError("Nombre del cliente requerido");
      if (seats <= 0) return setError("Cantidad de asientos inválida");

      const payload = {
        show_id: funcionId,
        customer_name: customerName.trim(),
        seats,
        status,

      };

      if (editId) await updateReservasApi(editId, payload);
      else await createReservasApi(payload);

      // limpiar formulario
      setEditId(null);
      setCustomerName("");
      setSeats(1);
      setStatus("pendiente");

      await load();
    } catch {
      setError("No se pudo guardar la reserva. ¿Token admin?");
    }
  };

  const startEdit = (v: Reservas) => {
    setEditId(v.id);
    setFuncionId(v.show_id);
    setCustomerName(v.customer_name || "");
    setSeats(v.seats);
    setStatus(v.status);

  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteReservasApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar la reserva. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Reservas (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <FormControl sx={{ width: 260 }}>
              <InputLabel id="funcion-label">Función</InputLabel>
              <Select
                labelId="funcion-label"
                label="Función"
                value={funcionId}
                onChange={(e) => setFuncionId(Number(e.target.value))}
              >
                {funcionesList.map(f => (
                  <MenuItem key={f.id} value={f.id}>{f.movie_title}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl sx={{ width: 150 }}>
              <InputLabel id="status-label">Estado</InputLabel>
              <Select
                labelId="status-label"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="reservado">Reservado</MenuItem>
                <MenuItem value="en_proceso">En proceso</MenuItem>
                <MenuItem value="finalizado">Finalizado</MenuItem>
              </Select>
            </FormControl>


            <TextField label="Nombre del cliente" value={customerName} onChange={e => setCustomerName(e.target.value)} fullWidth />
            <TextField label="Asientos" type="number" value={seats} onChange={e => setSeats(Number(e.target.value))} sx={{ width: 120 }} />
           
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setCustomerName(""); setSeats(1); setStatus("pendiente"); }}>Limpiar</Button>
            <Button variant="outlined" onClick={load}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Función</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Asientos</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Creado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map(v => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                {/* <TableCell>{v.show_nombre ?? v.show_id}</TableCell> */}
                <TableCell>{v.customer_name}</TableCell>
                <TableCell>{v.seats}</TableCell>
                <TableCell>{v.status}</TableCell>
                {/* <TableCell>{v.created_at ? new Date(v.created_at).toLocaleString() : "-"}</TableCell> */}
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

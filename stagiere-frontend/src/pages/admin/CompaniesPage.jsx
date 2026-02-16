import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Alert, CircularProgress, Chip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";

export default function CompaniesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // Form State
  const [formData, setFormData] = useState({ name: "", address: "", phone: "", email: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(EP.companies);
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (item = null) => {
    setEditItem(item);
    if (item) {
      setFormData({ name: item.name, address: item.address || "", phone: item.phone || "", email: item.email || "" });
    } else {
      setFormData({ name: "", address: "", phone: "", email: "" });
    }
    setError("");
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      if (editItem) {
        await api.put(`${EP.companies}/${editItem.id}`, formData);
      } else {
        await api.post(EP.companies, formData);
      }
      setOpen(false);
      fetchItems();
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`${EP.companies}/${id}`);
      fetchItems();
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Companies Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>Add Company</Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 1 }}>
        <Table>
          <TableHead sx={{ bgcolor: "background.neutral" }}>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Approved</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center"><CircularProgress /></TableCell></TableRow>
            ) : items.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.id}</TableCell>
                <TableCell>
                  <Typography fontWeight="bold">{u.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{u.address}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{u.email}</Typography>
                  <Typography variant="body2">{u.phone}</Typography>
                </TableCell>
                <TableCell>
                  <Chip label={u.is_approved ? "Approved" : "Pending"} size="small" color={u.is_approved ? "success" : "warning"} />
                </TableCell>
                <TableCell>
                  {!u.is_approved && (
                    <IconButton color="success" onClick={async () => { try { await api.put(`${EP.companies}/${u.id}/approve`); fetchItems(); } catch (err) { console.error(err); } }} title="Approve"><CheckCircleIcon /></IconButton>
                  )}
                  <IconButton color="primary" onClick={() => handleOpen(u)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => handleDelete(u.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {!loading && items.length === 0 && (
              <TableRow><TableCell colSpan={5} align="center">No companies found</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editItem ? "Edit Company" : "Add Company"}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2, mt: 1 }}>{error}</Alert>}
          <Box component="form" id="company-form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField label="Company Name" fullWidth value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            <TextField label="Address" fullWidth value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
            <TextField label="Email" fullWidth value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
            <TextField label="Phone" fullWidth value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button type="submit" form="company-form" variant="contained" disabled={submitting}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

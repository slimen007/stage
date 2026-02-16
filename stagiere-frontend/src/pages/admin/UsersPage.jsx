import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Chip, Dialog, DialogTitle, DialogContent, TextField, DialogActions, MenuItem, Alert, CircularProgress } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  // Form State
  const [formData, setFormData] = useState({ full_name: "", email: "", password: "", role: "INTERN", phone: "", company_id: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchUsers();
    api.get(EP.companies).then((r) => setCompanies(r.data)).catch(() => {});
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(EP.users);
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (user = null) => {
    setEditUser(user);
    if (user) {
      setFormData({ full_name: user.full_name, email: user.email, password: "", role: user.role, phone: user.phone || "", company_id: user.company_id ?? "" });
    } else {
      setFormData({ full_name: "", email: "", password: "", role: "INTERN", phone: "", company_id: "" });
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
      if (editUser) {
        const payload = { ...formData };
        if (!payload.password) delete payload.password;
        if (formData.role !== "COMPANY") payload.company_id = null;
        await api.put(`${EP.users}/${editUser.id}`, payload);
      } else {
        // Create
        await api.post(EP.users, formData);
      }
      setOpen(false);
      fetchUsers();
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`${EP.users}/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Users Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>Add User</Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 1 }}>
        <Table>
          <TableHead sx={{ bgcolor: "background.neutral" }}>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center"><CircularProgress /></TableCell></TableRow>
            ) : users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.id}</TableCell>
                <TableCell>{u.full_name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  <Chip
                    label={u.role}
                    size="small"
                    color={u.role === "ADMIN" ? "error" : u.role === "COMPANY" ? "primary" : "success"}
                    sx={{ fontWeight: "bold" }}
                  />
                </TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleOpen(u)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => handleDelete(u.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {!loading && users.length === 0 && (
              <TableRow><TableCell colSpan={5} align="center">No users found</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editUser ? "Edit User" : "Add User"}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2, mt: 1 }}>{error}</Alert>}
          <Box component="form" id="user-form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField label="Full Name" fullWidth value={formData.full_name} onChange={e => setFormData({ ...formData, full_name: e.target.value })} required />
            <TextField label="Email" fullWidth value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
            <TextField
              label={editUser ? "Password (leave blank to keep)" : "Password"}
              type="password"
              fullWidth
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              required={!editUser}
            />
            <TextField select label="Role" fullWidth value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} required>
              <MenuItem value="ADMIN">ADMIN</MenuItem>
              <MenuItem value="COMPANY">COMPANY</MenuItem>
              <MenuItem value="INTERN">INTERN</MenuItem>
            </TextField>
            {formData.role === "COMPANY" && (
              <TextField select label="Company" fullWidth value={formData.company_id} onChange={e => setFormData({ ...formData, company_id: e.target.value })}>
                <MenuItem value="">— None —</MenuItem>
                {companies.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
              </TextField>
            )}
            <TextField label="Phone" fullWidth value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button type="submit" form="user-form" variant="contained" disabled={submitting}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

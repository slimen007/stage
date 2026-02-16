import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Alert, CircularProgress, MenuItem, Chip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import dayjs from "dayjs";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";

export default function InternshipsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // Data for Selects
  const [interns, setInterns] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [supervisors, setSupervisors] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    intern_user_id: "",
    company_id: "",
    supervisor_user_id: "",
    start_date: "",
    end_date: "",
    type: "PFE",
    status: "DRAFT"
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchItems();
    fetchOptions();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(EP.internships);
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOptions = async () => {
    try {
      const [uRes, cRes] = await Promise.all([
        api.get(EP.users),
        api.get(EP.companies)
      ]);
      const allUsers = uRes.data;
      setInterns(allUsers.filter(u => u.role === "INTERN"));
      setSupervisors(allUsers.filter(u => u.role === "COMPANY"));
      setCompanies(cRes.data);
    } catch (err) {
      console.error("Failed to fetch options", err);
    }
  };

  const handleOpen = (item = null) => {
    setEditItem(item);
    if (item) {
      setFormData({
        title: item.title,
        intern_user_id: item.intern_user_id,
        company_id: item.company_id,
        supervisor_user_id: item.supervisor_user_id || "",
        start_date: item.start_date,
        end_date: item.end_date,
        type: item.type,
        status: item.status
      });
    } else {
      setFormData({
        title: "",
        intern_user_id: "",
        company_id: "",
        supervisor_user_id: "",
        start_date: "",
        end_date: "",
        type: "PFE",
        status: "DRAFT"
      });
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
      const payload = { ...formData };
      if (editItem) {
        await api.put(`${EP.internships}/${editItem.id}`, payload);
      } else {
        await api.post(EP.internships, payload);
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
      await api.delete(`${EP.internships}/${id}`);
      fetchItems();
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Internships Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>Add Internship</Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 1 }}>
        <Table>
          <TableHead sx={{ bgcolor: "background.neutral" }}>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Intern</TableCell>
              <TableCell>Company</TableCell>
              <TableCell>Dates</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={6} align="center"><CircularProgress /></TableCell></TableRow>
            ) : items.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <Typography fontWeight="bold">{u.title}</Typography>
                  <Chip label={u.type} size="small" variant="outlined" sx={{ mt: 0.5 }} />
                </TableCell>
                <TableCell>
                  {u.intern?.full_name || u.intern_user_id}
                </TableCell>
                <TableCell>
                  {u.company?.name || u.company_id}
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{u.start_date}</Typography>
                  <Typography variant="body2">{u.end_date}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={u.status}
                    size="small"
                    color={u.status === "ACTIVE" ? "success" : "default"}
                  />
                </TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleOpen(u)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => handleDelete(u.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {!loading && items.length === 0 && (
              <TableRow><TableCell colSpan={6} align="center">No internships found</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{editItem ? "Edit Internship" : "Add Internship"}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2, mt: 1 }}>{error}</Alert>}
          <Box component="form" id="internship-form" onSubmit={handleSubmit} sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mt: 1 }}>

            <TextField label="Title" fullWidth value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required sx={{ gridColumn: "span 2" }} />

            <TextField select label="Intern" fullWidth value={formData.intern_user_id} onChange={e => setFormData({ ...formData, intern_user_id: e.target.value })} required>
              {interns.map(i => <MenuItem key={i.id} value={i.id}>{i.full_name} ({i.email})</MenuItem>)}
            </TextField>

            <TextField select label="Supervisor (Company User)" fullWidth value={formData.supervisor_user_id} onChange={e => setFormData({ ...formData, supervisor_user_id: e.target.value })}>
              <MenuItem value="">None</MenuItem>
              {supervisors.map(s => <MenuItem key={s.id} value={s.id}>{s.full_name} ({s.email})</MenuItem>)}
            </TextField>

            <TextField select label="Company" fullWidth value={formData.company_id} onChange={e => setFormData({ ...formData, company_id: e.target.value })} required>
              {companies.map(c => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
            </TextField>

            <TextField select label="Type" fullWidth value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} required>
              <MenuItem value="PFE">PFE</MenuItem>
              <MenuItem value="SUMMER">SUMMER</MenuItem>
              <MenuItem value="OBSERVATION">OBSERVATION</MenuItem>
            </TextField>

            <TextField label="Start Date" type="date" fullWidth InputLabelProps={{ shrink: true }} value={formData.start_date} onChange={e => setFormData({ ...formData, start_date: e.target.value })} required />
            <TextField label="End Date" type="date" fullWidth InputLabelProps={{ shrink: true }} value={formData.end_date} onChange={e => setFormData({ ...formData, end_date: e.target.value })} required />

            <TextField select label="Status" fullWidth value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} sx={{ gridColumn: "span 2" }}>
              <MenuItem value="DRAFT">DRAFT</MenuItem>
              <MenuItem value="ACTIVE">ACTIVE</MenuItem>
              <MenuItem value="FINISHED">FINISHED</MenuItem>
              <MenuItem value="CANCELLED">CANCELLED</MenuItem>
            </TextField>

          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button type="submit" form="internship-form" variant="contained" disabled={submitting}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

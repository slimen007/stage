import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Chip, CircularProgress, MenuItem } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";
import { useAuth } from "../../auth/AuthProvider";

export default function AttendancePage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ internship_id: "", day: "", present: 1 });
  const [myInternship, setMyInternship] = useState(null);

  useEffect(() => {
    fetchItems();
    if (user.role === "INTERN") {
      api.get(EP.internships + "/me").then((r) => setMyInternship(r.data)).catch(() => setMyInternship(null));
    }
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(EP.attendance);
      setItems(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleOpen = () => {
    setFormData({
      internship_id: myInternship?.id ?? "",
      day: new Date().toISOString().split("T")[0],
      present: 1
    });
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(EP.attendance, formData);
      setOpen(false);
      fetchItems();
    } catch (e) { alert(e.response?.data?.message || "Error"); }
  };

  const handleValidate = async (id) => {
    try {
      await api.put(`${EP.attendance}/${id}/validate`);
      fetchItems();
    } catch (e) { alert(e.response?.data?.message); }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Attendance</Typography>
        {user.role === "INTERN" && <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>Check In</Button>}
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "background.neutral" }}>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Intern</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Validation</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? <TableRow><TableCell colSpan={5} align="center"><CircularProgress /></TableCell></TableRow> :
              items.map(row => (
                <TableRow key={row.id}>
                  <TableCell>{row.day}</TableCell>
                  <TableCell>{row.internship?.intern?.full_name || "Myself"}</TableCell>
                  <TableCell><Chip label={row.present ? "Present" : "Absent"} color={row.present ? "success" : "error"} size="small" /></TableCell>
                  <TableCell>
                    {row.validated_at ?
                      <Typography variant="caption" color="success.main" fontWeight="bold">Validated</Typography> :
                      <Typography variant="caption" color="warning.main">Pending</Typography>
                    }
                  </TableCell>
                  <TableCell>
                    {user.role === "COMPANY" && !row.validated_at && (
                      <IconButton color="success" onClick={() => handleValidate(row.id)}><CheckCircleIcon /></IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Attendance</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            {myInternship ? (
              <TextField label="Internship" fullWidth value={myInternship.title} InputProps={{ readOnly: true }} />
            ) : (
              <TextField label="Internship ID" fullWidth value={formData.internship_id} onChange={e => setFormData({ ...formData, internship_id: e.target.value })} required helperText="No internship assigned" />
            )}
            <TextField type="date" label="Day" fullWidth InputLabelProps={{ shrink: true }} value={formData.day} onChange={e => setFormData({ ...formData, day: e.target.value })} required />
            <TextField select label="Status" fullWidth value={formData.present} onChange={e => setFormData({ ...formData, present: e.target.value })}>
              <MenuItem value={1}>Present</MenuItem>
              <MenuItem value={0}>Absent</MenuItem>
            </TextField>
            <Button type="submit" variant="contained">Submit</Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

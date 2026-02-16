import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent, TextField, Chip, CircularProgress, MenuItem } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";
import { useAuth } from "../../auth/AuthProvider";

export default function DocumentsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ internship_id: "", doc_type: "REPORT" });
  const [myInternship, setMyInternship] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchItems();
    if (user.role === "INTERN") {
      api.get(EP.internships + "/me").then((r) => setMyInternship(r.data)).catch(() => setMyInternship(null));
    }
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(EP.documents);
      setItems(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleOpen = () => {
    setFormData({
      internship_id: myInternship?.id ?? "",
      doc_type: "REPORT"
    });
    setFile(null);
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file");

    const data = new FormData();
    data.append("internship_id", formData.internship_id);
    data.append("doc_type", formData.doc_type);
    data.append("file", file);

    try {
      await api.post(EP.documents + "/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
      setOpen(false);
      fetchItems();
    } catch (e) { alert(e.response?.data?.message); }
  };

  const handleStatus = async (id, status) => {
    try {
      await api.put(`${EP.documents}/${id}/status`, { status });
      fetchItems();
    } catch (e) { alert(e.response?.data?.message); }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Documents</Typography>
        {user.role === "INTERN" && <Button variant="contained" startIcon={<CloudUploadIcon />} onClick={handleOpen}>Upload Document</Button>}
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "background.neutral" }}>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Intern</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? <TableRow><TableCell colSpan={5} align="center"><CircularProgress /></TableCell></TableRow> :
              items.map(row => (
                <TableRow key={row.id}>
                  <TableCell>{row.doc_type}</TableCell>
                  <TableCell>{row.internship?.intern?.full_name}</TableCell>
                  <TableCell>{new Date(row.uploaded_at).toLocaleDateString()}</TableCell>
                  <TableCell><Chip label={row.status} color={row.status === "APPROVED" ? "success" : row.status === "REJECTED" ? "error" : "warning"} size="small" /></TableCell>
                  <TableCell>
                    {(user.role === "COMPANY" || user.role === "ADMIN") && row.status === "PENDING" && (
                      <>
                        <IconButton color="success" onClick={() => handleStatus(row.id, "APPROVED")}><CheckCircleIcon /></IconButton>
                        <IconButton color="error" onClick={() => handleStatus(row.id, "REJECTED")}><CancelIcon /></IconButton>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Upload Document</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField select label="Internship" fullWidth value={formData.internship_id} onChange={e => setFormData({ ...formData, internship_id: e.target.value })} required>
              {myInternship ? <MenuItem value={myInternship.id}>{myInternship.title}</MenuItem> : <MenuItem value="">No internship assigned</MenuItem>}
            </TextField>
            <TextField select label="Type" fullWidth value={formData.doc_type} onChange={e => setFormData({ ...formData, doc_type: e.target.value })}>
              <MenuItem value="CONVENTION">Convention</MenuItem>
              <MenuItem value="REPORT">Report</MenuItem>
              <MenuItem value="ATTESTATION">Attestation</MenuItem>
              <MenuItem value="OTHER">Other</MenuItem>
            </TextField>
            <Button variant="outlined" component="label">
              Upload File
              <input type="file" hidden onChange={e => setFile(e.target.files[0])} />
            </Button>
            {file && <Typography>{file.name}</Typography>}
            <Button type="submit" variant="contained">Submit</Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

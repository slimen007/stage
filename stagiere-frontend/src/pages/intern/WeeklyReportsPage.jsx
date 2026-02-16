import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Chip, CircularProgress } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RateReviewIcon from "@mui/icons-material/RateReview";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";
import { useAuth } from "../../auth/AuthProvider";

export default function WeeklyReportsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [formData, setFormData] = useState({ internship_id: "", week_start: "", content: "" });
  const [reviewData, setReviewData] = useState({ supervisor_comment: "" });
  const [myInternship, setMyInternship] = useState(null);

  useEffect(() => {
    fetchItems();
    if (user.role === "INTERN") {
      api.get(EP.internships + "/me").then((r) => setMyInternship(r.data)).catch(() => setMyInternship(null));
    }
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(EP.weeklyReports);
      setItems(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleOpen = () => {
    setFormData({
      internship_id: myInternship?.id ?? "",
      week_start: new Date().toISOString().split("T")[0],
      content: ""
    });
    setOpen(true);
  };

  const handleReview = (rpt) => {
    setSelectedReport(rpt);
    setReviewData({ supervisor_comment: rpt.supervisor_comment || "" });
    setReviewOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(EP.weeklyReports, formData);
      setOpen(false);
      fetchItems();
    } catch (e) { alert(e.response?.data?.message); }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.put(`${EP.weeklyReports}/${selectedReport.id}/review`, reviewData);
      setReviewOpen(false);
      fetchItems();
    } catch (e) { alert(e.response?.data?.message); }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Weekly Reports</Typography>
        {user.role === "INTERN" && <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>Submit Report</Button>}
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "background.neutral" }}>
            <TableRow>
              <TableCell>Week Start</TableCell>
              <TableCell>Intern</TableCell>
              <TableCell>Content</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Comments</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? <TableRow><TableCell colSpan={6} align="center"><CircularProgress /></TableCell></TableRow> :
              items.map(row => (
                <TableRow key={row.id}>
                  <TableCell>{row.week_start}</TableCell>
                  <TableCell>{row.internship?.intern?.full_name}</TableCell>
                  <TableCell sx={{ maxWidth: 300 }}>
                    <Typography noWrap>{row.content}</Typography>
                  </TableCell>
                  <TableCell><Chip label={row.status} color={row.status === "REVIEWED" ? "success" : "warning"} size="small" /></TableCell>
                  <TableCell sx={{ maxWidth: 300 }}><Typography noWrap>{row.supervisor_comment}</Typography></TableCell>
                  <TableCell>
                    {(user.role === "COMPANY" || user.role === "ADMIN") && (
                      <IconButton color="primary" onClick={() => handleReview(row)}><RateReviewIcon /></IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Submit Weekly Report</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            {myInternship ? (
              <TextField label="Internship" fullWidth value={myInternship.title} InputProps={{ readOnly: true }} />
            ) : (
              <TextField label="Internship ID" fullWidth value={formData.internship_id} onChange={e => setFormData({ ...formData, internship_id: e.target.value })} required />
            )}
            <TextField type="date" label="Week Start" fullWidth InputLabelProps={{ shrink: true }} value={formData.week_start} onChange={e => setFormData({ ...formData, week_start: e.target.value })} required />
            <TextField label="Content" multiline rows={4} fullWidth value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} required />
            <Button type="submit" variant="contained">Submit</Button>
          </Box>
        </DialogContent>
      </Dialog>

      <Dialog open={reviewOpen} onClose={() => setReviewOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Review Report</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2, bgcolor: "grey.100", p: 2, borderRadius: 1 }}>{selectedReport?.content}</Typography>
          <Box component="form" onSubmit={submitReview} sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Supervisor Comment" multiline rows={3} fullWidth value={reviewData.supervisor_comment} onChange={e => setReviewData({ ...reviewData, supervisor_comment: e.target.value })} required />
            <Button type="submit" variant="contained">Submit Review</Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

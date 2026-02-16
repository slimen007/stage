import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Chip, CircularProgress, MenuItem, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";
import { useAuth } from "../../auth/AuthProvider";

export default function CompanyOffersPage() {
    const { updateAuth } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ title: "", description: "", requirements: "", type: "PFE", location: "" });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(EP.offers + "/my");
            setItems(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleOpen = () => {
        setFormData({ title: "", description: "", requirements: "", type: "PFE", location: "" });
        setOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post(EP.offers, formData);
            if (data.token && data.user) updateAuth(data.token, data.user);
            setOpen(false);
            fetchItems();
        } catch (e) {
            alert(e.response?.data?.message || "Error");
        }
    };

    const handleCloseOffer = async (id) => {
        if (!window.confirm("Close this offer?")) return;
        try {
            await api.put(`${EP.offers}/${id}/close`);
            fetchItems();
        } catch (e) {
            alert(e.response?.data?.message || "Error");
        }
    };

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h5" fontWeight="bold">My Internship Offers</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>Post Offer</Button>
            </Box>

            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: "background.neutral" }}>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Posted On</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? <TableRow><TableCell colSpan={6} align="center"><CircularProgress /></TableCell></TableRow> :
                            items.map(row => (
                                <TableRow key={row.id}>
                                    <TableCell sx={{ fontWeight: "bold" }}>{row.title}</TableCell>
                                    <TableCell><Chip label={row.type} size="small" variant="outlined" /></TableCell>
                                    <TableCell>{row.location || "N/A"}</TableCell>
                                    <TableCell><Chip label={row.status} color={row.status === "OPEN" ? "success" : "default"} size="small" /></TableCell>
                                    <TableCell>{new Date(row.created_at).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        {row.status === "OPEN" && (
                                            <Button size="small" color="error" startIcon={<CloseIcon />} onClick={() => handleCloseOffer(row.id)}>
                                                Close
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Post New Offer</DialogTitle>
                <DialogContent>
                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                        <TextField label="Title" fullWidth value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                        <TextField label="Description" multiline rows={3} fullWidth value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                        <TextField label="Requirements" multiline rows={2} fullWidth value={formData.requirements} onChange={e => setFormData({ ...formData, requirements: e.target.value })} />
                        <TextField select label="Type" fullWidth value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
                            <MenuItem value="PFE">PFE</MenuItem>
                            <MenuItem value="SUMMER">SUMMER</MenuItem>
                            <MenuItem value="OBSERVATION">OBSERVATION</MenuItem>
                        </TextField>
                        <TextField label="Location" fullWidth value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                        <Button type="submit" variant="contained">Post Offer</Button>
                    </Box>
                </DialogContent>
            </Dialog>
        </Box>
    );
}

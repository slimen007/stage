import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Chip, CircularProgress, Alert } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RateReviewIcon from "@mui/icons-material/RateReview";
import StarIcon from "@mui/icons-material/Star";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";
import { useNavigate } from "react-router-dom";

export default function CompanyInternshipsPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(null);
    const nav = useNavigate();

    useEffect(() => {
        fetchItems();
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

    const handleApprove = async (internshipId) => {
        if (!window.confirm("Are you sure you want to approve this application?")) return;
        setProcessing(internshipId);
        try {
            await api.put(`${EP.internships}/${internshipId}/approve`);
            alert("Application approved successfully!");
            fetchItems();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to approve application");
        } finally {
            setProcessing(null);
        }
    };

    const handleReject = async (internshipId) => {
        if (!window.confirm("Are you sure you want to reject this application?")) return;
        setProcessing(internshipId);
        try {
            await api.put(`${EP.internships}/${internshipId}/reject`);
            alert("Application rejected");
            fetchItems();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to reject application");
        } finally {
            setProcessing(null);
        }
    };

    const pendingApplications = items.filter(item => item.status === "DRAFT");
    const activeInternships = items.filter(item => item.status === "ACTIVE");

    return (
        <Box>
            <Typography variant="h5" fontWeight="bold" mb={3}>My Internships</Typography>
            
            {/* Pending Applications Section */}
            {pendingApplications.length > 0 && (
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" fontWeight="bold" mb={2} color="warning.main">
                        Pending Applications ({pendingApplications.length})
                    </Typography>
                    <TableContainer component={Paper} sx={{ borderRadius: 2, mb: 3 }}>
                        <Table>
                            <TableHead sx={{ bgcolor: "background.neutral" }}>
                                <TableRow>
                                    <TableCell>Title</TableCell>
                                    <TableCell>Intern</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Dates</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {pendingApplications.map(u => (
                                    <TableRow key={u.id}>
                                        <TableCell>{u.title}</TableCell>
                                        <TableCell>{u.intern?.full_name || "N/A"}</TableCell>
                                        <TableCell>{u.intern?.email || "N/A"}</TableCell>
                                        <TableCell>{u.start_date} - {u.end_date}</TableCell>
                                        <TableCell>
                                            <Chip label={u.status} size="small" color="warning" />
                                        </TableCell>
                                        <TableCell>
                                            <Button 
                                                startIcon={<CheckCircleIcon />} 
                                                size="small" 
                                                color="success"
                                                onClick={() => handleApprove(u.id)}
                                                disabled={processing === u.id}
                                                sx={{ mr: 1 }}
                                            >
                                                Approve
                                            </Button>
                                            <Button 
                                                startIcon={<CancelIcon />} 
                                                size="small" 
                                                color="error"
                                                onClick={() => handleReject(u.id)}
                                                disabled={processing === u.id}
                                            >
                                                Reject
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            )}

            {/* Active Internships Section */}
            <Typography variant="h6" fontWeight="bold" mb={2}>
                Active Internships ({activeInternships.length})
            </Typography>
            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: "background.neutral" }}>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Intern</TableCell>
                            <TableCell>Dates</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? <TableRow><TableCell colSpan={5} align="center"><CircularProgress /></TableCell></TableRow> :
                            activeInternships.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        {pendingApplications.length === 0 ? "No internships found" : "No active internships"}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                activeInternships.map(u => (
                                    <TableRow key={u.id}>
                                        <TableCell>{u.title}</TableCell>
                                        <TableCell>{u.intern?.full_name || "N/A"}</TableCell>
                                        <TableCell>{u.start_date} - {u.end_date}</TableCell>
                                        <TableCell>
                                            <Chip label={u.status} size="small" color="success" />
                                        </TableCell>
                                        <TableCell>
                                            <Button startIcon={<StarIcon />} size="small" onClick={() => nav(`/company/evaluations?internship_id=${u.id}`)}>
                                                Evaluate
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )
                        }
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

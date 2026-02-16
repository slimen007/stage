import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, TextField, InputAdornment, Grid, Card, CardContent, CardActions, Button, Chip, CircularProgress, Alert, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";
import { useAuth } from "../../auth/AuthProvider";

export default function InternshipSearchPage() {
    const { user } = useAuth();
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState(null);
    const [applyOpen, setApplyOpen] = useState(false);
    const [applyData, setApplyData] = useState({ start_date: "", end_date: "" });
    const [applying, setApplying] = useState(false);
    const [myInternship, setMyInternship] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedQuery(query), 500);
        return () => clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        fetchOffers();
        if (user?.role === "INTERN") {
            fetchMyInternship();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedQuery]);

    const fetchMyInternship = async () => {
        try {
            const { data } = await api.get(EP.internships + "/me");
            setMyInternship(data);
        } catch (e) {
            setMyInternship(null);
        }
    };

    const fetchOffers = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(EP.offers, { params: { q: debouncedQuery } });
            setOffers(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = async (offer) => {
        try {
            const { data } = await api.get(`${EP.offers}/${offer.id}`);
            setSelectedOffer(data);
            setDetailsOpen(true);
        } catch (e) {
            alert(e.response?.data?.message || "Failed to load offer details");
        }
    };

    const handleApply = (offer) => {
        setSelectedOffer(offer);
        setApplyData({ start_date: "", end_date: "" });
        setApplyOpen(true);
    };

    const handleSubmitApplication = async () => {
        if (!applyData.start_date || !applyData.end_date) {
            alert("Please provide start and end dates");
            return;
        }
        setApplying(true);
        try {
            await api.post(`${EP.offers}/${selectedOffer.id}/apply`, applyData);
            alert("Application submitted successfully!");
            setApplyOpen(false);
            fetchMyInternship();
        } catch (e) {
            alert(e.response?.data?.message || "Failed to submit application");
        } finally {
            setApplying(false);
        }
    };

    // Removed handleAcceptInternship - students no longer need to accept
    // Company approval automatically activates the internship

    return (
        <Box>
            <Box sx={{ mb: 4, textAlign: "center" }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>Find Your Internship</Typography>
                <Typography color="text.secondary" mb={3}>Search by skill, title, or keyword</Typography>
                <TextField
                    fullWidth
                    placeholder="Search internships..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    InputProps={{
                        startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
                        sx: { bgcolor: "background.paper", borderRadius: 3 }
                    }}
                    sx={{ maxWidth: 600 }}
                />
            </Box>

            {loading ? <Box sx={{ display: "flex", justifyContent: "center" }}><CircularProgress /></Box> : (
                <Grid container spacing={3}>
                    {offers.length === 0 ? (
                        <Grid item xs={12}><Typography align="center">No offers found matching your search.</Typography></Grid>
                    ) : offers.map(offer => (
                        <Grid item xs={12} md={6} lg={4} key={offer.id}>
                            <Card sx={{ height: "100%", display: "flex", flexDirection: "column", borderRadius: 3, transition: "0.2s", "&:hover": { transform: "translateY(-4px)", boxShadow: 4 } }}>
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography variant="overline" color="text.secondary" fontWeight="bold">{offer.type}</Typography>
                                    <Typography variant="h6" fontWeight="bold" gutterBottom>{offer.title}</Typography>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2, color: "text.secondary" }}>
                                        <BusinessIcon fontSize="small" />
                                        <Typography variant="body2">{offer.company?.name || "Unknown Company"}</Typography>
                                    </Box>
                                    {offer.location && (
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2, color: "text.secondary" }}>
                                            <LocationOnIcon fontSize="small" />
                                            <Typography variant="body2">{offer.location}</Typography>
                                        </Box>
                                    )}
                                    <Typography variant="body2" color="text.secondary" sx={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden"
                                    }}>
                                        {offer.description}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ p: 2, pt: 0 }}>
                                    <Button variant="contained" fullWidth onClick={() => handleViewDetails(offer)}>View Details</Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Offer Details Dialog */}
            <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>{selectedOffer?.title}</DialogTitle>
                <DialogContent>
                    {selectedOffer && (
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Chip label={selectedOffer.type} size="small" />
                                <Chip label={selectedOffer.status} size="small" color={selectedOffer.status === "OPEN" ? "success" : "default"} />
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <BusinessIcon fontSize="small" />
                                <Typography variant="body1">{selectedOffer.company?.name || "Unknown Company"}</Typography>
                            </Box>
                            {selectedOffer.location && (
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <LocationOnIcon fontSize="small" />
                                    <Typography variant="body1">{selectedOffer.location}</Typography>
                                </Box>
                            )}
                            <Typography variant="h6" sx={{ mt: 2 }}>Description</Typography>
                            <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>{selectedOffer.description}</Typography>
                            {selectedOffer.requirements && (
                                <>
                                    <Typography variant="h6">Requirements</Typography>
                                    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>{selectedOffer.requirements}</Typography>
                                </>
                            )}
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                    {selectedOffer && !myInternship && selectedOffer.status === "OPEN" && (
                        <Button variant="contained" onClick={() => { setDetailsOpen(false); handleApply(selectedOffer); }}>
                            Apply Now
                        </Button>
                    )}
                </DialogActions>
            </Dialog>

            {/* Apply Dialog */}
            <Dialog open={applyOpen} onClose={() => setApplyOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Apply for {selectedOffer?.title}</DialogTitle>
                <DialogContent>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
                        <TextField
                            label="Start Date"
                            type="date"
                            value={applyData.start_date}
                            onChange={(e) => setApplyData({ ...applyData, start_date: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                            fullWidth
                            required
                        />
                        <TextField
                            label="End Date"
                            type="date"
                            value={applyData.end_date}
                            onChange={(e) => setApplyData({ ...applyData, end_date: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                            fullWidth
                            required
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setApplyOpen(false)} disabled={applying}>Cancel</Button>
                    <Button variant="contained" onClick={handleSubmitApplication} disabled={applying}>
                        {applying ? <CircularProgress size={20} /> : "Submit Application"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Show status messages for student's internship */}
            {myInternship && (
                <Alert 
                    severity={myInternship.status === "ACTIVE" ? "success" : myInternship.status === "DRAFT" ? "info" : "warning"} 
                    sx={{ mt: 3 }}
                >
                    <Box>
                        <Typography variant="body1" fontWeight="bold">
                            {myInternship.status === "ACTIVE" && "Your internship is active!"}
                            {myInternship.status === "DRAFT" && "Application pending approval"}
                            {myInternship.status === "CANCELLED" && "Application rejected"}
                            {!["ACTIVE", "DRAFT", "CANCELLED"].includes(myInternship.status) && `Status: ${myInternship.status}`}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                            {myInternship.title} at {myInternship.company?.name}
                        </Typography>
                        {myInternship.status === "DRAFT" && (
                            <Typography variant="body2" sx={{ mt: 1, fontStyle: "italic" }}>
                                Waiting for company approval. You will be notified once your application is reviewed.
                            </Typography>
                        )}
                        {myInternship.status === "ACTIVE" && (
                            <Typography variant="body2" sx={{ mt: 1 }}>
                                Start Date: {myInternship.start_date} | End Date: {myInternship.end_date}
                            </Typography>
                        )}
                    </Box>
                </Alert>
            )}
        </Box>
    );
}

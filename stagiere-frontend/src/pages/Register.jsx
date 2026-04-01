import React, { useState } from "react";
import { Box, Paper, TextField, Typography, Button, Alert, CircularProgress, MenuItem, Link } from "@mui/material";
import { useAuth } from "../auth/AuthProvider";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "INTERN",
    phone: "",
    company_id: "",
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const payload = { ...formData };
      if (!payload.company_id) delete payload.company_id;
      if (!payload.phone) delete payload.phone;
      await register(payload);
      nav("/dashboard");
    } catch (e2) {
      setErr(e2?.response?.data?.message || e2.message || "Inscription impossible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        bgcolor: "#f0f4f8",
        overflow: "hidden",
      }}
    >
      {/* Left: Hero */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          px: 4,
          py: 6,
          position: "relative",
          background: "linear-gradient(135deg, #0891b2 0%, #0d9488 50%, #0f766e 100%)",
          color: "white",
        }}
      >
        <Box sx={{ position: "absolute", top: 24, left: 24 }}>
          <Typography variant="h6" fontWeight="bold">STAGIERE</Typography>
        </Box>
        <Box sx={{ maxWidth: 420, textAlign: { xs: "center", md: "left" } }}>
          <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-start" }, mb: 2 }}>
            <PersonAddIcon sx={{ fontSize: 56, opacity: 0.95 }} />
          </Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ lineHeight: 1.2 }}>
            Inscription
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.95, mb: 2 }}>
            Stagiaire ou tuteur (entreprise) : crée ton compte en quelques minutes.
          </Typography>
          <Typography variant="body2" component="span" sx={{ opacity: 0.85, display: "block", mb: 0.5 }}>
            • Stagiaire : documente ton stage, dépose tes rapports, suis ta progression.
          </Typography>
          <Typography variant="body2" component="span" sx={{ opacity: 0.85, display: "block" }}>
            • Tuteur / Entreprise : publie des offres, gère les stagiaires, évalue les rapports.
          </Typography>
        </Box>
        <Box sx={{ position: "absolute", bottom: -40, right: -40, width: 200, height: 200, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.08)" }} />
      </Box>

      {/* Right: Form */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", px: 3, py: 4 }}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            width: "100%",
            maxWidth: 420,
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <Typography variant="h5" fontWeight="bold" color="primary" gutterBottom>
            Créer un compte
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Stagiaire ou superviseur (tuteur) : remplis le formulaire pour t&apos;inscrire.
          </Typography>

          {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

          <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Nom complet"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              fullWidth
              required
              disabled={loading}
            />
            <TextField
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              fullWidth
              required
              disabled={loading}
            />
            <TextField
              label="Mot de passe"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              fullWidth
              required
              disabled={loading}
            />
            <TextField
              select
              label="Je m'inscris en tant que"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              fullWidth
              required
              disabled={loading}
              helperText={formData.role === "INTERN" ? "Stagiaire (élève en stage)" : "Tuteur / Entreprise (maître de stage)"}
            >
              <MenuItem value="INTERN">Stagiaire / Élève</MenuItem>
              <MenuItem value="COMPANY">Tuteur / Entreprise (superviseur)</MenuItem>
            </TextField>
            <TextField
              label="Téléphone (optionnel)"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              fullWidth
              disabled={loading}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              endIcon={loading ? null : <ArrowForwardIcon />}
              sx={{ mt: 1, py: 1.5, fontWeight: 600 }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "S&apos;inscrire"}
            </Button>
          </Box>

          <Typography variant="body2" sx={{ mt: 3, textAlign: "center" }}>
            Déjà un compte ?{" "}
            <Link component={RouterLink} to="/login" color="primary" fontWeight="600">
              Se connecter
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

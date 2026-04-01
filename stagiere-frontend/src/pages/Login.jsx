import React, { useState } from "react";
import { Box, Paper, TextField, Typography, Button, Alert, CircularProgress, Link } from "@mui/material";
import { useAuth } from "../auth/AuthProvider";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import SchoolIcon from "@mui/icons-material/School";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await login(email, password);
      nav("/dashboard");
    } catch (e2) {
      setErr(e2?.response?.data?.message || e2.message || "Connexion impossible");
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
      {/* Left: Hero (Mon Stage Pro style) */}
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
          background: "linear-gradient(135deg, #0d9488 0%, #0891b2 50%, #0e7490 100%)",
          color: "white",
        }}
      >
        <Box sx={{ position: "absolute", top: 24, left: 24 }}>
          <Typography variant="h6" fontWeight="bold">STAGIERE</Typography>
        </Box>
        <Box sx={{ maxWidth: 420, textAlign: { xs: "center", md: "left" } }}>
          <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-start" }, mb: 2 }}>
            <SchoolIcon sx={{ fontSize: 56, opacity: 0.95 }} />
          </Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ lineHeight: 1.2 }}>
            Appli de suivi de stage
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.95, mb: 2 }}>
            Connecte-toi pour documenter ton stage, suivre ta progression et préparer ton rapport.
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Plateforme pour stagiaires, entreprises et administrateurs.
          </Typography>
        </Box>
        {/* Decorative shapes */}
        <Box
          sx={{
            position: "absolute",
            bottom: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "20%",
            right: 20,
            width: 100,
            height: 100,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.06)",
          }}
        />
      </Box>

      {/* Right: Form */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 3,
          py: 4,
        }}
      >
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
            Connexion
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Accède à ton espace STAGIERE
          </Typography>

          {err && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErr("")}>
              {err}
            </Alert>
          )}

          <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
              disabled={loading}
            />
            <TextField
              label="Mot de passe"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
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
              {loading ? <CircularProgress size={24} color="inherit" /> : "Se connecter"}
            </Button>
          </Box>

          <Typography variant="body2" sx={{ mt: 3, textAlign: "center" }}>
            Pas encore de compte ?{" "}
            <Link component={RouterLink} to="/register" color="primary" fontWeight="600">
              S&apos;inscrire (stagiaire ou tuteur)
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

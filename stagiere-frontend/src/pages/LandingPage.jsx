import React, { useEffect } from "react";
import { Box, Typography, Button, Container, Grid, Card, CardContent, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import SchoolIcon from "@mui/icons-material/School";
import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import SearchIcon from "@mui/icons-material/Search";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function LandingPage() {
  const nav = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // إذا كان المستخدم مسجل الدخول، اذهب إلى Dashboard
    if (user) {
      nav("/dashboard", { replace: true });
    }
  }, [user, nav]);

  const features = [
    {
      icon: <SearchIcon sx={{ fontSize: 40 }} />,
      title: "Recherche de stages",
      description: "Trouvez des opportunités de stage adaptées à votre profil"
    },
    {
      icon: <AssignmentIcon sx={{ fontSize: 40 }} />,
      title: "Suivi de présence",
      description: "Enregistrez votre présence quotidienne facilement"
    },
    {
      icon: <AssessmentIcon sx={{ fontSize: 40 }} />,
      title: "Rapports hebdomadaires",
      description: "Documentez votre progression avec des rapports détaillés"
    }
  ];

  const roles = [
    {
      icon: <PersonIcon sx={{ fontSize: 48 }} />,
      title: "Stagiaire",
      description: "Recherchez des stages, suivez votre progression et documentez votre expérience",
      color: "#0d9488"
    },
    {
      icon: <BusinessIcon sx={{ fontSize: 48 }} />,
      title: "Entreprise",
      description: "Publiez des offres, gérez les candidatures et évaluez vos stagiaires",
      color: "#0891b2"
    },
    {
      icon: <SchoolIcon sx={{ fontSize: 48 }} />,
      title: "Administrateur",
      description: "Gérez l'ensemble de la plateforme et consultez les statistiques",
      color: "#0e7490"
    }
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      {/* Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0d9488 0%, #0891b2 50%, #0e7490 100%)",
          color: "white",
          py: 8,
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Decorative shapes */}
        <Box
          sx={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.1)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -50,
            left: -50,
            width: 200,
            height: 200,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
          }}
        />

        <Container maxWidth="lg">
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 6 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <SchoolIcon sx={{ fontSize: 40 }} />
              <Typography variant="h4" fontWeight="bold">
                STAGIERE
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="outlined"
                sx={{
                  color: "white",
                  borderColor: "rgba(255,255,255,0.5)",
                  "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" }
                }}
                onClick={() => nav("/login")}
              >
                Connexion
              </Button>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "white",
                  color: "primary.main",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.9)" }
                }}
                onClick={() => nav("/register")}
              >
                S'inscrire
              </Button>
            </Box>
          </Box>

          <Box sx={{ textAlign: "center", maxWidth: 800, mx: "auto", position: "relative", zIndex: 1 }}>
            <Typography
              variant="h2"
              fontWeight="bold"
              gutterBottom
              sx={{ fontSize: { xs: "2.5rem", md: "3.5rem" }, lineHeight: 1.2 }}
            >
              Plateforme de gestion
              <br />
              de stages
            </Typography>
            <Typography
              variant="h5"
              sx={{ opacity: 0.95, mb: 4, fontWeight: 400 }}
            >
              Simplifiez la recherche, le suivi et l'évaluation des stages
            </Typography>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => nav("/register")}
                sx={{
                  bgcolor: "white",
                  color: "primary.main",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.9)" }
                }}
              >
                Commencer maintenant
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => nav("/login")}
                sx={{
                  color: "white",
                  borderColor: "rgba(255,255,255,0.5)",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.1rem",
                  "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" }
                }}
              >
                Se connecter
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" fontWeight="bold" textAlign="center" gutterBottom>
          Fonctionnalités principales
        </Typography>
        <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 6 }}>
          Tout ce dont vous avez besoin pour gérer vos stages efficacement
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  p: 3,
                  borderRadius: 3,
                  border: "1px solid rgba(0,0,0,0.08)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
                  }
                }}
              >
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 2,
                    bgcolor: "primary.main",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Roles Section */}
      <Box sx={{ bgcolor: "#f1f5f9", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight="bold" textAlign="center" gutterBottom>
            Pour qui ?
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 6 }}>
            Une plateforme adaptée à chaque profil
          </Typography>

          <Grid container spacing={4}>
            {roles.map((role, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    border: "1px solid rgba(0,0,0,0.08)",
                    height: "100%",
                    textAlign: "center",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      bgcolor: `${role.color}20`,
                      color: role.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3
                    }}
                  >
                    {role.icon}
                  </Box>
                  <Typography variant="h5" fontWeight="bold" gutterBottom>
                    {role.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {role.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Pourquoi choisir STAGIERE ?
            </Typography>
            <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 3 }}>
              {[
                "Interface intuitive et moderne",
                "Suivi en temps réel de votre progression",
                "Gestion centralisée des documents",
                "Communication facilitée avec les entreprises",
                "Rapports et statistiques détaillés"
              ].map((benefit, index) => (
                <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <CheckCircleIcon sx={{ color: "primary.main", fontSize: 28 }} />
                  <Typography variant="h6" fontWeight={500}>
                    {benefit}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                bgcolor: "primary.main",
                borderRadius: 3,
                p: 6,
                color: "white",
                textAlign: "center"
              }}
            >
              <SchoolIcon sx={{ fontSize: 80, mb: 2, opacity: 0.9 }} />
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Prêt à commencer ?
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, opacity: 0.95 }}>
                Rejoignez STAGIERE dès aujourd'hui et simplifiez la gestion de vos stages
              </Typography>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => nav("/register")}
                sx={{
                  bgcolor: "white",
                  color: "primary.main",
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.9)" }
                }}
              >
                Créer un compte
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          bgcolor: "#1e293b",
          color: "white",
          py: 4,
          textAlign: "center"
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mb: 2 }}>
            <SchoolIcon />
            <Typography variant="h6" fontWeight="bold">
              STAGIERE
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Plateforme de gestion de stages — © 2024
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

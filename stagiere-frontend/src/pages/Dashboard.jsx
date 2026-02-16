import React, { useEffect, useState } from "react";
import { Box, Grid, Paper, Typography, CircularProgress } from "@mui/material";
import { useAuth } from "../auth/AuthProvider";
import { api } from "../api/axios";
import { EP } from "../api/endpoints";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import AssignmentIcon from "@mui/icons-material/Assignment";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import SummarizeIcon from "@mui/icons-material/Summarize";
import GradingIcon from "@mui/icons-material/Grading";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const iconMap = {
  users: <PeopleIcon />,
  interns: <PeopleIcon />,
  companies: <BusinessIcon />,
  internships: <AssignmentIcon />,
  activeInternships: <AssignmentIcon />,
  attendanceRate: <EventAvailableIcon />,
  reportsSubmitted: <SummarizeIcon />,
  evaluationsCompleted: <GradingIcon />,
  pendingReports: <SummarizeIcon />,
  default: <TrendingUpIcon />,
};

function StatCard({ title, value, color = "primary.main", iconKey = "default" }) {
  const icon = iconMap[iconKey] || iconMap.default;
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        height: "100%",
        borderRadius: 3,
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 1 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            bgcolor: `${color}20`,
            color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </Box>
      </Box>
      <Typography variant="h4" fontWeight="bold" sx={{ color }}>{value}</Typography>
      <Typography variant="body2" color="text.secondary" fontWeight="500">{title}</Typography>
    </Paper>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get(EP.dashboard);
        setStats(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", height: "50vh" }}>
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    );
  }
  if (!stats) return <Typography color="text.secondary">Impossible de charger les statistiques</Typography>;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="text.primary" gutterBottom>
          Bonjour, {user?.full_name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Suis ta progression et documente ton stage
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {user.role === "ADMIN" && (
          <>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="users" title="Utilisateurs" value={stats.users} color="#0d9488" /></Grid>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="interns" title="Stagiaires" value={stats.totalInterns ?? stats.users} color="#0891b2" /></Grid>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="companies" title="Entreprises" value={stats.companies} color="#10b981" /></Grid>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="activeInternships" title="Stages actifs" value={stats.activeInternships ?? stats.internships} color="#f59e0b" /></Grid>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="attendanceRate" title="Taux de présence" value={`${stats.attendanceRate ?? 0} %`} color="#8b5cf6" /></Grid>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="reportsSubmitted" title="Rapports déposés" value={stats.reportsSubmitted ?? 0} color="#06b6d4" /></Grid>
            <Grid item xs={12} sm={6} md={4}><StatCard iconKey="evaluationsCompleted" title="Évaluations" value={stats.evaluationsCompleted ?? 0} color="#ec4899" /></Grid>
          </>
        )}

        {user.role === "COMPANY" && (
          <>
            <Grid item xs={12} md={6}><StatCard iconKey="internships" title="Mes stages" value={stats.internships} color="#0d9488" /></Grid>
            <Grid item xs={12} md={6}><StatCard iconKey="pendingReports" title="Rapports en attente" value={stats.pendingReports} color="#f59e0b" /></Grid>
          </>
        )}

        {user.role === "INTERN" && (
          <>
            {stats.message ? (
              <Grid item xs={12}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    border: "1px solid rgba(0,0,0,0.06)",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CheckCircleIcon sx={{ fontSize: 48, color: "primary.main", opacity: 0.8 }} />
                  <Typography variant="h6" fontWeight="600">{stats.message}</Typography>
                  <Typography variant="body2" color="text.secondary">Tu n’as pas encore de stage assigné.</Typography>
                </Paper>
              </Grid>
            ) : (
              <>
                <Grid item xs={12} md={4}><StatCard title="Stage" value={stats.internship?.length > 18 ? stats.internship?.slice(0, 18) + "…" : stats.internship} color="#0d9488" /></Grid>
                <Grid item xs={12} md={4}><StatCard title="Statut" value={stats.status} color="#0891b2" /></Grid>
                <Grid item xs={12} md={4}><StatCard iconKey="attendanceRate" title="Présence" value={`${stats.attendanceRate ?? 0} %`} color="#10b981" /></Grid>
                <Grid item xs={12} md={4}><StatCard title="Jours présents" value={stats.daysPresent ?? 0} color="#f59e0b" /></Grid>
                <Grid item xs={12} md={4}><StatCard iconKey="reportsSubmitted" title="Rapports hebdo" value={stats.reports} color="#8b5cf6" /></Grid>
              </>
            )}
          </>
        )}
      </Grid>
    </Box>
  );
}

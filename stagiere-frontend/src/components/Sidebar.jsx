import React from "react";
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Typography, Divider } from "@mui/material";
import { useAuth } from "../auth/AuthProvider";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import AssignmentIcon from "@mui/icons-material/Assignment";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import SummarizeIcon from "@mui/icons-material/Summarize";
import DescriptionIcon from "@mui/icons-material/Description";
import LogoutIcon from "@mui/icons-material/Logout";
import GradingIcon from "@mui/icons-material/Grading";
import PostAddIcon from "@mui/icons-material/PostAdd";
import SearchIcon from "@mui/icons-material/Search";
import AnalyticsIcon from "@mui/icons-material/Analytics";

const MENU = [
  { label: "Tableau de bord", path: "/dashboard", icon: <DashboardIcon />, roles: ["ADMIN", "COMPANY", "INTERN"] },
  { label: "Utilisateurs", path: "/admin/users", icon: <PeopleIcon />, roles: ["ADMIN"] },
  { label: "Entreprises", path: "/admin/companies", icon: <BusinessIcon />, roles: ["ADMIN"] },
  { label: "Stages", path: "/admin/internships", icon: <AssignmentIcon />, roles: ["ADMIN"] },
  { label: "Analytics", path: "/admin/analytics", icon: <AnalyticsIcon />, roles: ["ADMIN"] },
  { label: "Rechercher des stages", path: "/intern/search", icon: <SearchIcon />, roles: ["INTERN"] },
  { label: "Présence", path: "/intern/attendance", icon: <EventAvailableIcon />, roles: ["INTERN"] },
  { label: "Rapports hebdo", path: "/intern/weekly-reports", icon: <SummarizeIcon />, roles: ["INTERN"] },
  { label: "Documents", path: "/intern/documents", icon: <DescriptionIcon />, roles: ["INTERN"] },
  { label: "Mes offres", path: "/company/offers", icon: <PostAddIcon />, roles: ["COMPANY"] },
  { label: "Stages", path: "/company/internships", icon: <AssignmentIcon />, roles: ["COMPANY"] },
  { label: "Évaluations", path: "/company/evaluations", icon: <GradingIcon />, roles: ["COMPANY"] },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 260,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 260,
          boxSizing: "border-box",
          bgcolor: "#ffffff",
          borderRight: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "2px 0 12px rgba(0,0,0,0.04)",
        },
      }}
    >
      <Box sx={{ p: 2.5, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <Typography variant="h6" fontWeight="bold" color="primary">
          STAGIERE
        </Typography>
        <Typography variant="caption" color="text.secondary">Suivi de stage</Typography>
      </Box>

      <List sx={{ flex: 1, py: 2, px: 1 }}>
        {MENU.map((item) => {
          if (!item.roles.includes(user.role)) return null;
          const active = loc.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={active}
                onClick={() => nav(item.path)}
                sx={{
                  borderRadius: 2,
                  py: 1.25,
                  "&.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "white",
                    "&:hover": { bgcolor: "primary.dark" },
                  },
                  "&.Mui-selected .MuiListItemIcon-root": { color: "white" },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: active ? "inherit" : "text.secondary" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 500 }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider />
      <List sx={{ px: 1, py: 1 }}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleLogout}
            sx={{ borderRadius: 2, color: "error.main", py: 1.25 }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: "error.main" }}><LogoutIcon /></ListItemIcon>
            <ListItemText primary="Déconnexion" primaryTypographyProps={{ fontWeight: 500 }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}

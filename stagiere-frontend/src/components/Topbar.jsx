import React from "react";
import { AppBar, Toolbar, Typography, Box, Chip, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import { useAuth } from "../auth/AuthProvider";

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#ffffff",
        color: "text.primary",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
      }}
    >
      <Toolbar sx={{ gap: 1, minHeight: { xs: 56, sm: 64 } }}>
        <Box
          component="button"
          onClick={onMenu}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            borderRadius: 2,
            border: "none",
            bgcolor: "transparent",
            color: "text.primary",
            cursor: "pointer",
            "&:hover": { bgcolor: "action.hover" },
          }}
        >
          <MenuIcon />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }} color="text.primary">
          {user?.role === "ADMIN" ? "Administration" : user?.role === "COMPANY" ? "Espace entreprise" : "Espace stagiaire"}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Chip
            label={user?.email || "invité"}
            size="small"
            sx={{
              bgcolor: "grey.100",
              fontWeight: 500,
              border: "1px solid",
              borderColor: "divider",
            }}
          />
          <Button
            onClick={logout}
            color="error"
            variant="outlined"
            size="small"
            startIcon={<LogoutIcon />}
            sx={{ fontWeight: 600, textTransform: "none" }}
          >
            Déconnexion
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

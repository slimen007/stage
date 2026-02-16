import { createTheme } from "@mui/material/styles";

// Mon Stage Pro–inspired: clean, light, welcoming (https://monstage.pro/)
export const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f0f4f8",
      paper: "#ffffff",
    },
    primary: {
      main: "#0d9488",
      light: "#5eead4",
      dark: "#0f766e",
      contrastText: "#fff",
    },
    secondary: {
      main: "#0891b2",
      light: "#67e8f9",
      dark: "#0e7490",
    },
    success: { main: "#10b981" },
    warning: { main: "#f59e0b" },
    error: { main: "#ef4444" },
    info: { main: "#0ea5e9" },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: ["Poppins", "Inter", "system-ui", "sans-serif"].join(","),
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12,
          padding: "10px 24px",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 4px 14px rgba(13, 148, 136, 0.35)",
          },
        },
        contained: {
          "&:hover": {
            boxShadow: "0 4px 14px rgba(13, 148, 136, 0.35)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          border: "1px solid rgba(0,0,0,0.04)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          border: "1px solid rgba(0,0,0,0.04)",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "medium",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            backgroundColor: "#fff",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 10 },
      },
    },
  },
});

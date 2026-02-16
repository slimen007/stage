import React, { useState } from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Topbar onMenu={() => setOpen(true)} />
      <Box sx={{ display: "flex", flex: 1 }}>
        <Sidebar open={open} onClose={() => setOpen(false)} />
        <Box
          component="main"
          sx={{
            flex: 1,
            px: 2,
            py: 2,
            width: "100%",
            maxWidth: 1600,
            mx: "auto",
            boxSizing: "border-box",
            bgcolor: "background.default",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

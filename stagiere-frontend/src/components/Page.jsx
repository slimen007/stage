import React from "react";
import { Box, Typography } from "@mui/material";

export default function Page({ title, subtitle, right, children }) {
  return (
    <Box sx={{ px: 2, py: 2 }}>
      <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2, mb: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>{title}</Typography>
          {subtitle && <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>{subtitle}</Typography>}
        </Box>
        {right}
      </Box>
      {children}
    </Box>
  );
}

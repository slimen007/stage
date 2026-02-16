import React from "react";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Typography } from "@mui/material";

export default function DataGridCard({ title, columns, rows, loading, emptyMessage = "No data", renderRow, children }) {
  return (
    <Paper sx={{ borderRadius: 2, overflow: "hidden" }}>
      {title && (
        <Typography variant="h6" sx={{ p: 2, fontWeight: 700 }}>
          {title}
        </Typography>
      )}
      <TableContainer>
        <Table size="medium">
          {columns?.length > 0 && (
            <TableHead sx={{ bgcolor: "action.hover" }}>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id || col.field} sx={{ fontWeight: 700 }}>
                    {col.headerName || col.label || col.field}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
          )}
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns?.length || 1} align="center" sx={{ py: 4 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : children ? (
              children
            ) : rows?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns?.length || 1} align="center" sx={{ py: 4, color: "text.secondary" }}>
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              renderRow && rows?.map(renderRow)
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

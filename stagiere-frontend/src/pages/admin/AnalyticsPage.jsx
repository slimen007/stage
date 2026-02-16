import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, Grid, CircularProgress } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";

const COLORS = ["#7C4DFF", "#00E5FF", "#00C853", "#FF9800", "#E91E63", "#9C27B0"];

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: res } = await api.get(EP.analytics);
        setData(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data) {
    return <Typography color="error">Failed to load analytics</Typography>;
  }

  const statusPieData = Object.entries(data.internshipsByStatus || {}).map(([name, value]) => ({ name, value }));

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Analytics</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Internships per company</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.internshipsPerCompany || []} margin={{ top: 10, right: 20, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="company_name" angle={-35} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: "rgba(30,30,40,0.95)", borderRadius: 8 }} />
                <Bar dataKey="count" fill="#7C4DFF" name="Internships" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Internships by status</Typography>
            {statusPieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {statusPieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "rgba(30,30,40,0.95)", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <Box sx={{ height: 300, display: "grid", placeItems: "center", color: "text.secondary" }}>No data</Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Attendance rate</Typography>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200 }}>
              <Typography variant="h2" fontWeight="bold" color="primary">{data.attendanceRate ?? 0}%</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Evaluation averages</Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, pt: 2 }}>
              <Typography>Technical: <strong>{Number(data.evaluationAverages?.avg_technical || 0).toFixed(2)}</strong></Typography>
              <Typography>Communication: <strong>{Number(data.evaluationAverages?.avg_communication || 0).toFixed(2)}</strong></Typography>
              <Typography>Discipline: <strong>{Number(data.evaluationAverages?.avg_discipline || 0).toFixed(2)}</strong></Typography>
              <Typography>Final: <strong>{Number(data.evaluationAverages?.avg_final || 0).toFixed(2)}</strong></Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

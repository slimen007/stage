import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, TextField, CircularProgress, Alert, MenuItem } from "@mui/material";
import { useSearchParams, useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";

export default function EvaluationPage() {
  const [params] = useSearchParams();
  const internshipId = params.get("internship_id");
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    technical_score: 5,
    communication_score: 5,
    discipline_score: 5,
    feedback: ""
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (internshipId) fetchEvaluation();
  }, [internshipId]);

  const fetchEvaluation = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`${EP.evaluations}/internship/${internshipId}`);
      if (data) {
        setFormData({
          technical_score: Number(data.technical_score) || 5,
          communication_score: Number(data.communication_score) || 5,
          discipline_score: Number(data.discipline_score) || 5,
          feedback: data.feedback || ""
        });
      }
    } catch {
      // 404 = no evaluation yet
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!internshipId) return setError("No internship selected");
    try {
      await api.post(EP.evaluations, {
        internship_id: Number(internshipId),
        technical_score: formData.technical_score,
        communication_score: formData.communication_score,
        discipline_score: formData.discipline_score,
        feedback: formData.feedback
      });
      alert("Evaluation saved");
      nav("/company/internships");
    } catch (e) {
      setError(e.response?.data?.message || "Error saving evaluation");
    }
  };

  if (!internshipId) return <Typography>Please select an internship from the list.</Typography>;

  return (
    <Box maxWidth={600} mx="auto">
      <Typography variant="h5" fontWeight="bold" mb={3}>Intern Evaluation</Typography>

      {loading ? <CircularProgress /> : (
        <Paper sx={{ p: 4 }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

            <TextField select label="Technical score (1-10)" fullWidth value={formData.technical_score} onChange={e => setFormData({ ...formData, technical_score: Number(e.target.value) })}>
              {[1,2,3,4,5,6,7,8,9,10].map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </TextField>

            <TextField select label="Communication (1-10)" fullWidth value={formData.communication_score} onChange={e => setFormData({ ...formData, communication_score: Number(e.target.value) })}>
              {[1,2,3,4,5,6,7,8,9,10].map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </TextField>

            <TextField select label="Discipline (1-10)" fullWidth value={formData.discipline_score} onChange={e => setFormData({ ...formData, discipline_score: Number(e.target.value) })}>
              {[1,2,3,4,5,6,7,8,9,10].map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </TextField>

            <TextField label="Feedback" multiline rows={4} fullWidth value={formData.feedback} onChange={e => setFormData({ ...formData, feedback: e.target.value })} />

            <Button type="submit" variant="contained" size="large">Save Evaluation</Button>
          </Box>
        </Paper>
      )}
    </Box>
  );
}

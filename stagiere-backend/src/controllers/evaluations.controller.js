import { Evaluation, Internship } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const calcFinal = (t, c, d) => {
  const tt = Number(t || 0), cc = Number(c || 0), dd = Number(d || 0);
  return Number(((tt + cc + dd) / 3).toFixed(2));
};

export const getEvaluationByInternship = asyncHandler(async (req, res) => {
  const { internshipId } = req.params;

  if (req.user.role === "INTERN") {
    // Verify internship belongs to user
    const internship = await Internship.findByPk(internshipId);
    if (!internship || internship.intern_user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }
  } else if (req.user.role === "COMPANY") {
    const internship = await Internship.findByPk(internshipId);
    if (!internship || internship.supervisor_user_id !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }
  }

  const row = await Evaluation.findOne({ where: { internship_id: internshipId } });
  if (!row) return res.status(404).json({ message: "Evaluation not found" });
  res.json(row);
});

export const upsertEvaluation = asyncHandler(async (req, res) => {
  const { internship_id, technical_score, communication_score, discipline_score, feedback } = req.body || {};
  if (!internship_id) return res.status(400).json({ message: "internship_id required" });

  // Security check
  const internship = await Internship.findByPk(internship_id);
  if (!internship) return res.status(404).json({ message: "Internship not found" });

  if (req.user.role === "COMPANY") {
    if (internship.supervisor_user_id !== req.user.id) {
      return res.status(403).json({ message: "You are not the supervisor" });
    }
  } else if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Only Supervisors or Admins can evaluate" });
  }

  const final_score = calcFinal(technical_score, communication_score, discipline_score);

  const existing = await Evaluation.findOne({ where: { internship_id } });
  if (!existing) {
    const row = await Evaluation.create({
      internship_id,
      technical_score: technical_score ?? 0,
      communication_score: communication_score ?? 0,
      discipline_score: discipline_score ?? 0,
      final_score,
      feedback: feedback || null
    });
    return res.status(201).json(row);
  }

  existing.technical_score = technical_score ?? existing.technical_score;
  existing.communication_score = communication_score ?? existing.communication_score;
  existing.discipline_score = discipline_score ?? existing.discipline_score;
  existing.final_score = final_score;
  existing.feedback = feedback ?? existing.feedback;

  await existing.save();
  res.json(existing);
});

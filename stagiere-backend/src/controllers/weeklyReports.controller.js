import { Op } from "sequelize";
import { WeeklyReport, Internship, User } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listWeeklyReports = asyncHandler(async (req, res) => {
  const { role, id } = req.user;
  const { internship_id } = req.query;

  let where = {};

  if (role === "INTERN") {
    const internships = await Internship.findAll({ where: { intern_user_id: id }, attributes: ["id"] });
    const ids = internships.map((i) => i.id);
    if (ids.length === 0) return res.json([]);
    where.internship_id = { [Op.in]: ids };
  } else if (role === "COMPANY") {
    const internships = await Internship.findAll({ where: { supervisor_user_id: id }, attributes: ["id"] });
    const ids = internships.map((i) => i.id);
    if (ids.length === 0) return res.json([]);
    where.internship_id = { [Op.in]: ids };
  }

  if (internship_id) {
    const sid = Number(internship_id);
    if (role === "INTERN" || role === "COMPANY") {
      const ids = where.internship_id?.[Op.in] || [];
      if (ids.length && !ids.includes(sid)) return res.status(403).json({ message: "Access denied" });
    }
    where.internship_id = sid;
  }

  const rows = await WeeklyReport.findAll({
    where,
    include: [{ model: Internship, as: "internship", include: [{ model: User, as: "intern", attributes: ["id", "full_name"] }] }],
    order: [["week_start", "DESC"]]
  });
  res.json(rows);
});

export const createWeeklyReport = asyncHandler(async (req, res) => {
  const { internship_id, week_start, content } = req.body || {};
  if (!internship_id || !week_start || !content) {
    return res.status(400).json({ message: "internship_id, week_start, content required" });
  }

  // Verify ownership
  if (req.user.role === "INTERN") {
    const internship = await Internship.findByPk(internship_id);
    if (!internship || internship.intern_user_id !== req.user.id) {
      return res.status(403).json({ message: "This is not your internship" });
    }
  }

  const row = await WeeklyReport.create({
    internship_id,
    week_start,
    content,
    status: "SUBMITTED"
  });
  res.status(201).json(row);
});

export const reviewWeeklyReport = asyncHandler(async (req, res) => {
  const row = await WeeklyReport.findByPk(req.params.id, { include: ["internship"] });
  if (!row) return res.status(404).json({ message: "Report not found" });

  if (req.user.role === "COMPANY") {
    if (row.internship.supervisor_user_id !== req.user.id) {
      return res.status(403).json({ message: "You are not the supervisor" });
    }
  }

  const { supervisor_comment } = req.body || {};
  row.supervisor_comment = supervisor_comment || null;
  row.status = "REVIEWED";
  await row.save();

  res.json({ message: "Reviewed" });
});

export const deleteWeeklyReport = asyncHandler(async (req, res) => {
  const row = await WeeklyReport.findByPk(req.params.id);
  if (!row) return res.status(404).json({ message: "Report not found" });
  await row.destroy();
  res.json({ message: "Deleted" });
});

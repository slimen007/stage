import { Op } from "sequelize";
import { Attendance, Internship, User, Company } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listAttendance = asyncHandler(async (req, res) => {
  const { role, id } = req.user;
  const { internship_id } = req.query;

  let where = {};
  const include = [
    {
      model: Internship,
      as: "internship",
      include: [
        { model: User, as: "intern", attributes: ["id", "full_name", "email"] },
        { model: Company, as: "company", attributes: ["id", "name"] }
      ]
    }
  ];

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
      if (ids.length && !ids.includes(sid)) return res.status(403).json({ message: "Access denied to this internship" });
    }
    where.internship_id = sid;
  }

  const rows = await Attendance.findAll({ where, include, order: [["day", "DESC"]] });
  res.json(rows);
});

export const createAttendance = asyncHandler(async (req, res) => {
  const { internship_id, day, present } = req.body || {};
  if (!internship_id || !day || present === undefined) {
    return res.status(400).json({ message: "internship_id, day, present required" });
  }

  // Verify ownership
  if (req.user.role === "INTERN") {
    const internship = await Internship.findByPk(internship_id);
    if (!internship || internship.intern_user_id !== req.user.id) {
      return res.status(403).json({ message: "This is not your internship" });
    }
  }

  const row = await Attendance.create({
    internship_id,
    day,
    present,
    validated_by: null,
    validated_at: null
  });
  res.status(201).json(row);
});

export const validateAttendance = asyncHandler(async (req, res) => {
  const row = await Attendance.findByPk(req.params.id, { include: ["internship"] });
  if (!row) return res.status(404).json({ message: "Attendance not found" });

  if (req.user.role === "COMPANY") {
    if (row.internship.supervisor_user_id !== req.user.id) {
      return res.status(403).json({ message: "You are not the supervisor of this internship" });
    }
  }

  row.validated_by = req.user.id;
  row.validated_at = new Date();
  await row.save();

  res.json({ message: "Validated" });
});

export const deleteAttendance = asyncHandler(async (req, res) => {
  const row = await Attendance.findByPk(req.params.id);
  if (!row) return res.status(404).json({ message: "Attendance not found" });
  await row.destroy();
  res.json({ message: "Deleted" });
});

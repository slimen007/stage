import fs from "fs";
import path from "path";
import { Document, Internship, User } from "../models/index.js";
import { Op } from "sequelize";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listDocuments = asyncHandler(async (req, res) => {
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

  const rows = await Document.findAll({
    where,
    include: [{ model: Internship, as: "internship", include: [{ model: User, as: "intern", attributes: ["id", "full_name"] }] }],
    order: [["uploaded_at", "DESC"]]
  });
  res.json(rows);
});

export const uploadDocument = asyncHandler(async (req, res) => {
  const { internship_id, doc_type } = req.body || {};
  if (!internship_id || !doc_type) return res.status(400).json({ message: "internship_id and doc_type required" });
  if (!req.file) return res.status(400).json({ message: "file is required" });

  // Security
  if (req.user.role === "INTERN") {
    const internship = await Internship.findByPk(internship_id);
    if (!internship || internship.intern_user_id !== req.user.id) {
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      return res.status(403).json({ message: "This is not your internship" });
    }
  }

  const row = await Document.create({
    internship_id,
    doc_type,
    file_path: req.file.path.replace(/\\/g, "/"),
    status: "PENDING",
    uploaded_at: new Date()
  });

  res.status(201).json(row);
});

export const setDocumentStatus = asyncHandler(async (req, res) => {
  const row = await Document.findByPk(req.params.id, { include: ["internship"] });
  if (!row) return res.status(404).json({ message: "Document not found" });

  if (req.user.role === "COMPANY") {
    if (row.internship.supervisor_user_id !== req.user.id) {
      return res.status(403).json({ message: "You are not the supervisor" });
    }
  }

  const { status } = req.body || {};
  if (!["PENDING", "APPROVED", "REJECTED"].includes(status)) {
    return res.status(400).json({ message: "status must be PENDING/APPROVED/REJECTED" });
  }

  row.status = status;
  await row.save();
  res.json({ message: "Updated" });
});

export const deleteDocument = asyncHandler(async (req, res) => {
  const row = await Document.findByPk(req.params.id);
  if (!row) return res.status(404).json({ message: "Document not found" });

  try {
    if (row.file_path && fs.existsSync(row.file_path)) fs.unlinkSync(row.file_path);
  } catch { }

  await row.destroy();
  res.json({ message: "Deleted" });
});

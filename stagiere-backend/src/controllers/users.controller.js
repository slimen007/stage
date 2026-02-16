import bcrypt from "bcrypt";
import { User } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password_hash"] } });
  res.json(users);
});

export const getUser = asyncHandler(async (req, res) => {
  const u = await User.findByPk(req.params.id, { attributes: { exclude: ["password_hash"] } });
  if (!u) return res.status(404).json({ message: "User not found" });
  res.json(u);
});

export const createUser = asyncHandler(async (req, res) => {
  const { full_name, email, password, role, phone, company_id } = req.body || {};
  if (!full_name || !email || !password || !role) {
    return res.status(400).json({ message: "full_name, email, password, role required" });
  }
  const validRoles = ["ADMIN", "COMPANY", "INTERN"];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role. Must be ADMIN, COMPANY, or INTERN" });
  }
  const exists = await User.findOne({ where: { email } });
  if (exists) return res.status(409).json({ message: "Email already exists" });

  const password_hash = await bcrypt.hash(password, 10);
  const u = await User.create({
    full_name,
    email,
    password_hash,
    role,
    phone: phone || null,
    company_id: role === "COMPANY" ? (company_id || null) : null,
    is_active: 1
  });
  res.status(201).json({ id: u.id, full_name: u.full_name, email: u.email, role: u.role, company_id: u.company_id });
});

export const updateUser = asyncHandler(async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ message: "User not found" });

  const { full_name, phone, role, is_active, company_id } = req.body || {};
  if (full_name !== undefined) u.full_name = full_name;
  if (phone !== undefined) u.phone = phone;
  if (role !== undefined) u.role = role;
  if (is_active !== undefined) u.is_active = is_active;
  if (role === "COMPANY" && company_id !== undefined) u.company_id = company_id || null;

  await u.save();
  res.json({ message: "Updated" });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ message: "User not found" });

  const { password } = req.body || {};
  if (!password) return res.status(400).json({ message: "password required" });

  u.password_hash = await bcrypt.hash(password, 10);
  await u.save();
  res.json({ message: "Password updated" });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ message: "User not found" });
  await u.destroy();
  res.json({ message: "Deleted" });
});

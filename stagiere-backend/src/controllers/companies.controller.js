import { Company } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listCompanies = asyncHandler(async (req, res) => {
  res.json(await Company.findAll());
});

export const createCompany = asyncHandler(async (req, res) => {
  const { name, address, phone, email } = req.body || {};
  if (!name) return res.status(400).json({ message: "name required" });
  const c = await Company.create({ name, address, phone, email });
  res.status(201).json(c);
});

export const updateCompany = asyncHandler(async (req, res) => {
  const c = await Company.findByPk(req.params.id);
  if (!c) return res.status(404).json({ message: "Company not found" });

  const { name, address, phone, email, is_approved } = req.body || {};
  if (name !== undefined) c.name = name;
  if (address !== undefined) c.address = address;
  if (phone !== undefined) c.phone = phone;
  if (email !== undefined) c.email = email;
  if (is_approved !== undefined && req.user?.role === "ADMIN") c.is_approved = is_approved ? 1 : 0;

  await c.save();
  res.json({ message: "Updated" });
});

export const approveCompany = asyncHandler(async (req, res) => {
  const c = await Company.findByPk(req.params.id);
  if (!c) return res.status(404).json({ message: "Company not found" });
  c.is_approved = 1;
  await c.save();
  res.json({ message: "Company approved" });
});

export const deleteCompany = asyncHandler(async (req, res) => {
  const c = await Company.findByPk(req.params.id);
  if (!c) return res.status(404).json({ message: "Company not found" });
  await c.destroy();
  res.json({ message: "Deleted" });
});

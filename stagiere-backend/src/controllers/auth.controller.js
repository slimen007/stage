import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, Company } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "email and password required" });

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  if (user.is_active === 0) return res.status(403).json({ message: "Account disabled" });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: user.id, role: user.role, email: user.email, company_id: user.company_id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    token,
    user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role, company_id: user.company_id }
  });
});

export const register = asyncHandler(async (req, res) => {
  const { full_name, email, password, role, phone, company_id } = req.body || {};
  if (!full_name || !email || !password || !role) {
    return res.status(400).json({ message: "full_name, email, password, role required" });
  }
  const validRoles = ["COMPANY", "INTERN"];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role. Use COMPANY or INTERN. Admin accounts are created by administrators." });
  }
  const exists = await User.findOne({ where: { email } });
  if (exists) return res.status(409).json({ message: "Email already registered" });

  const password_hash = await bcrypt.hash(password, 10);
  let finalCompanyId = role === "COMPANY" ? company_id || null : null;

  if (role === "COMPANY" && !finalCompanyId) {
    const newCompany = await Company.create({
      name: `Entreprise de ${full_name}`,
      email: email,
      phone: phone || null,
      is_approved: 1
    });
    finalCompanyId = newCompany.id;
  }

  const u = await User.create({
    full_name,
    email,
    password_hash,
    role,
    phone: phone || null,
    company_id: finalCompanyId,
    is_active: 1
  });
  const token = jwt.sign(
    { id: u.id, role: u.role, email: u.email, company_id: u.company_id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.status(201).json({
    token,
    user: { id: u.id, full_name: u.full_name, email: u.email, role: u.role, company_id: u.company_id }
  });
});

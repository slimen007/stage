import { Internship, User, Company } from "../models/index.js";
import { Op } from "sequelize";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listInternships = asyncHandler(async (req, res) => {
  const { role, id, company_id } = req.user || {};
  let where = {};
  if (role === "INTERN") {
    where.intern_user_id = id;
  } else if (role === "COMPANY") {
    // Get company_id from user if not in token
    let userCompanyId = company_id;
    if (!userCompanyId) {
      const user = await User.findByPk(id);
      userCompanyId = user?.company_id;
    }
    
    // Show internships where supervisor is this user OR where company_id matches and status is DRAFT (pending applications)
    if (userCompanyId) {
      where[Op.or] = [
        { supervisor_user_id: id },
        { company_id: userCompanyId, status: "DRAFT", supervisor_user_id: null }
      ];
    } else {
      // If no company_id, only show internships where this user is supervisor
      where.supervisor_user_id = id;
    }
  }

  const rows = await Internship.findAll({
    where,
    include: [
      { model: User, as: "intern", attributes: ["id", "full_name", "email"] },
      { model: User, as: "supervisor", attributes: ["id", "full_name", "email"] },
      { model: Company, as: "company" }
    ],
    order: [["created_at", "DESC"]]
  });
  res.json(rows);
});

export const getMyInternship = asyncHandler(async (req, res) => {
  const { role, id } = req.user;
  if (role !== "INTERN") return res.status(403).json({ message: "Only interns can use this endpoint" });
  const internship = await Internship.findOne({
    where: { intern_user_id: id },
    include: [
      { model: User, as: "intern", attributes: ["id", "full_name", "email"] },
      { model: Company, as: "company", attributes: ["id", "name"] }
    ]
  });
  if (!internship) return res.status(404).json({ message: "No internship assigned" });
  res.json(internship);
});

export const createInternship = asyncHandler(async (req, res) => {
  const {
    intern_user_id, company_id, supervisor_user_id,
    title, start_date, end_date, type, status
  } = req.body || {};

  if (!intern_user_id || !company_id || !title || !start_date || !end_date || !type) {
    return res.status(400).json({ message: "intern_user_id, company_id, title, start_date, end_date, type required" });
  }

  // Validate Intern
  const intern = await User.findByPk(intern_user_id);
  if (!intern || intern.role !== "INTERN") {
    return res.status(400).json({ message: "Invalid intern_user_id (must exist and have role INTERN)" });
  }

  // Validate Company
  const company = await Company.findByPk(company_id);
  if (!company) {
    return res.status(400).json({ message: "Invalid company_id" });
  }

  // Validate Supervisor if provided
  if (supervisor_user_id) {
    const supervisor = await User.findByPk(supervisor_user_id);
    if (!supervisor || supervisor.role !== "COMPANY") {
      return res.status(400).json({ message: "Invalid supervisor_user_id (must exist and have role COMPANY)" });
    }
  }

  const row = await Internship.create({
    intern_user_id,
    company_id,
    supervisor_user_id: supervisor_user_id || null,
    title,
    start_date,
    end_date,
    type,
    status: status || "DRAFT"
  });

  res.status(201).json(row);
});

export const updateInternship = asyncHandler(async (req, res) => {
  const row = await Internship.findByPk(req.params.id);
  if (!row) return res.status(404).json({ message: "Internship not found" });

  const fields = [
    "intern_user_id", "company_id", "supervisor_user_id",
    "title", "start_date", "end_date", "type", "status"
  ];
  for (const f of fields) {
    if (req.body?.[f] !== undefined) row[f] = req.body[f];
  }

  await row.save();
  res.json({ message: "Updated" });
});

export const deleteInternship = asyncHandler(async (req, res) => {
  const row = await Internship.findByPk(req.params.id);
  if (!row) return res.status(404).json({ message: "Internship not found" });
  await row.destroy();
  res.json({ message: "Deleted" });
});

export const acceptInternship = asyncHandler(async (req, res) => {
  const { role, id: intern_user_id } = req.user;
  if (role !== "INTERN") {
    return res.status(403).json({ message: "Only interns can accept internships" });
  }

  const internship = await Internship.findByPk(req.params.id, {
    include: [
      { model: User, as: "intern", attributes: ["id", "full_name", "email"] },
      { model: Company, as: "company", attributes: ["id", "name"] }
    ]
  });

  if (!internship) return res.status(404).json({ message: "Internship not found" });
  if (internship.intern_user_id !== intern_user_id) {
    return res.status(403).json({ message: "You can only accept your own internship" });
  }
  if (internship.status !== "ACTIVE") {
    return res.status(400).json({ message: `You can only accept internships that have been approved by the company. Current status: ${internship.status}` });
  }

  // This endpoint is now just for confirmation - the internship is already ACTIVE
  res.json({ message: "Internship is active", internship });
});

export const approveApplication = asyncHandler(async (req, res) => {
  const { role, id: supervisor_user_id, company_id } = req.user;
  if (role !== "COMPANY") {
    return res.status(403).json({ message: "Only companies can approve applications" });
  }

  const internship = await Internship.findByPk(req.params.id, {
    include: [
      { model: User, as: "intern", attributes: ["id", "full_name", "email"] },
      { model: Company, as: "company", attributes: ["id", "name"] }
    ]
  });

  if (!internship) return res.status(404).json({ message: "Internship not found" });
  
  // Get company_id from user if not in token
  let userCompanyId = company_id;
  if (!userCompanyId) {
    const user = await User.findByPk(supervisor_user_id);
    userCompanyId = user?.company_id;
  }
  
  // Check if this company owns this internship
  if (internship.company_id !== userCompanyId) {
    return res.status(403).json({ message: "You can only approve applications for your company" });
  }
  
  if (internship.status !== "DRAFT") {
    return res.status(400).json({ message: `Cannot approve internship with status: ${internship.status}` });
  }

  // Approve the application: set status to ACTIVE and assign supervisor
  internship.status = "ACTIVE";
  internship.supervisor_user_id = supervisor_user_id;
  await internship.save();

  res.json({ message: "Application approved successfully", internship });
});

export const rejectApplication = asyncHandler(async (req, res) => {
  const { role, id: userId, company_id } = req.user;
  if (role !== "COMPANY") {
    return res.status(403).json({ message: "Only companies can reject applications" });
  }

  const internship = await Internship.findByPk(req.params.id);
  if (!internship) return res.status(404).json({ message: "Internship not found" });
  
  // Get company_id from user if not in token
  let userCompanyId = company_id;
  if (!userCompanyId) {
    const user = await User.findByPk(userId);
    userCompanyId = user?.company_id;
  }
  
  // Check if this company owns this internship
  if (internship.company_id !== userCompanyId) {
    return res.status(403).json({ message: "You can only reject applications for your company" });
  }
  
  if (internship.status !== "DRAFT") {
    return res.status(400).json({ message: `Cannot reject internship with status: ${internship.status}` });
  }

  // Reject the application: set status to CANCELLED
  internship.status = "CANCELLED";
  await internship.save();

  res.json({ message: "Application rejected", internship });
});

import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listCompanies, createCompany, updateCompany, deleteCompany, approveCompany } from "../controllers/companies.controller.js";

const router = Router();
router.use(auth);
router.get("/", listCompanies);
router.post("/", requireRole("ADMIN"), createCompany);
router.put("/:id", requireRole("ADMIN"), updateCompany);
router.put("/:id/approve", requireRole("ADMIN"), approveCompany);
router.delete("/:id", requireRole("ADMIN"), deleteCompany);

export default router;

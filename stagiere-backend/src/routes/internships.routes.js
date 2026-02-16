import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listInternships, getMyInternship, createInternship, updateInternship, deleteInternship, acceptInternship, approveApplication, rejectApplication } from "../controllers/internships.controller.js";

const router = Router();
router.use(auth);

router.get("/", listInternships);
router.get("/me", getMyInternship);
router.post("/", requireRole("ADMIN"), createInternship);
router.put("/:id", requireRole("ADMIN"), updateInternship);
router.put("/:id/accept", requireRole("INTERN"), acceptInternship); // Students confirm their internship
router.put("/:id/approve", requireRole("COMPANY"), approveApplication); // Companies approve student applications
router.put("/:id/reject", requireRole("COMPANY"), rejectApplication); // Companies reject student applications
router.delete("/:id", requireRole("ADMIN"), deleteInternship);

export default router;

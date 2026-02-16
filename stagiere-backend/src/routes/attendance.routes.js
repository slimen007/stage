import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listAttendance, createAttendance, validateAttendance, deleteAttendance } from "../controllers/attendance.controller.js";

const router = Router();
router.use(auth);

router.get("/", listAttendance);
router.post("/", requireRole("INTERN", "ADMIN"), createAttendance);
router.put("/:id/validate", requireRole("COMPANY", "ADMIN"), validateAttendance);
router.delete("/:id", requireRole("ADMIN"), deleteAttendance);

export default router;

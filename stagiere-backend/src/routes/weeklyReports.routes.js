import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listWeeklyReports, createWeeklyReport, reviewWeeklyReport, deleteWeeklyReport } from "../controllers/weeklyReports.controller.js";

const router = Router();
router.use(auth);

router.get("/", listWeeklyReports);
router.post("/", requireRole("INTERN", "ADMIN"), createWeeklyReport);
router.put("/:id/review", requireRole("COMPANY", "ADMIN"), reviewWeeklyReport);
router.delete("/:id", requireRole("ADMIN"), deleteWeeklyReport);

export default router;

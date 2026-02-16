import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { getEvaluationByInternship, upsertEvaluation } from "../controllers/evaluations.controller.js";

const router = Router();
router.use(auth);

router.get("/internship/:internshipId", getEvaluationByInternship);
router.post("/", requireRole("COMPANY", "ADMIN"), upsertEvaluation);

export default router;

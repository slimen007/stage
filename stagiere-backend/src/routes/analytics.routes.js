import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { getAnalytics } from "../controllers/analytics.controller.js";

const router = Router();
router.use(auth, requireRole("ADMIN"));
router.get("/", getAnalytics);

export default router;

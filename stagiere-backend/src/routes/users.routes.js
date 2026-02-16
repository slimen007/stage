import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listUsers, getUser, createUser, updateUser, resetPassword, deleteUser } from "../controllers/users.controller.js";

const router = Router();
router.use(auth, requireRole("ADMIN"));

router.get("/", listUsers);
router.get("/:id", getUser);
router.post("/", createUser);
router.put("/:id", updateUser);
router.put("/:id/password", resetPassword);
router.delete("/:id", deleteUser);

export default router;

import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listOffers, getMyOffers, createOffer, closeOffer, getOfferById, applyForOffer } from "../controllers/internshipOffers.controller.js";

const router = Router();
router.use(auth);

router.get("/", listOffers); // Public to all roles (Interns search here)
router.get("/:id", getOfferById); // Get offer details
router.get("/my", requireRole("COMPANY"), getMyOffers);
router.post("/", requireRole("COMPANY"), createOffer);
router.post("/:id/apply", requireRole("INTERN"), applyForOffer); // Students apply for offers
router.put("/:id/close", requireRole("COMPANY", "ADMIN"), closeOffer);

export default router;

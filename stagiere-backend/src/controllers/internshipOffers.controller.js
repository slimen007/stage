import jwt from "jsonwebtoken";
import { InternshipOffer, Company, User, Internship } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Op } from "sequelize";

export const listOffers = asyncHandler(async (req, res) => {
    const { q, type, company_id } = req.query;
    const where = { status: "OPEN" };

    if (q) {
        where[Op.or] = [
            { title: { [Op.iLike]: `%${q}%` } },
            { description: { [Op.iLike]: `%${q}%` } },
            { requirements: { [Op.iLike]: `%${q}%` } }
        ];
    }

    if (type) where.type = type;
    if (company_id) where.company_id = company_id;

    const rows = await InternshipOffer.findAll({
        where,
        include: [{ model: Company, as: "company", where: { is_approved: 1 }, required: true }],
        order: [["created_at", "DESC"]]
    });
    res.json(rows);
});

export const getMyOffers = asyncHandler(async (req, res) => {
    const { company_id, role } = req.user;

    if (role !== "COMPANY" || !company_id) {
        return res.json([]);
    }

    const rows = await InternshipOffer.findAll({
        where: { company_id },
        order: [['created_at', 'DESC']]
    });
    res.json(rows);
});

export const createOffer = asyncHandler(async (req, res) => {
    const { title, description, requirements, type, location } = req.body;
    let { company_id } = req.user;
    const { role, id: userId } = req.user;

    if (role !== "COMPANY") return res.status(403).json({ message: "Only companies can create offers" });

    let userUpdated = false;
    if (!company_id) {
        const user = await User.findByPk(userId);
        if (!user) return res.status(401).json({ message: "User not found" });
        const newCompany = await Company.create({
            name: `Entreprise de ${user.full_name}`,
            email: user.email,
            phone: user.phone || null,
            is_approved: 1
        });
        user.company_id = newCompany.id;
        await user.save();
        company_id = newCompany.id;
        userUpdated = true;
    }

    if (!title || !description || !type) {
        return res.status(400).json({ message: "title, description, type required" });
    }

    const offer = await InternshipOffer.create({
        company_id,
        title,
        description,
        requirements,
        type,
        location,
        status: "OPEN"
    });

    const payload = { offer };
    if (userUpdated && process.env.JWT_SECRET) {
        const user = await User.findByPk(userId, { attributes: ["id", "full_name", "email", "role", "company_id"] });
        const token = jwt.sign(
            { id: user.id, role: user.role, email: user.email, company_id: user.company_id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
        payload.token = token;
        payload.user = { id: user.id, full_name: user.full_name, email: user.email, role: user.role, company_id: user.company_id };
    }
    res.status(201).json(payload);
});

export const closeOffer = asyncHandler(async (req, res) => {
    const offer = await InternshipOffer.findByPk(req.params.id);
    if (!offer) return res.status(404).json({ message: "Offer not found" });

    offer.status = "CLOSED";
    await offer.save();
    res.json({ message: "Offer closed" });
});

export const getOfferById = asyncHandler(async (req, res) => {
    const offer = await InternshipOffer.findByPk(req.params.id, {
        include: [{ model: Company, as: "company" }]
    });
    if (!offer) return res.status(404).json({ message: "Offer not found" });
    res.json(offer);
});

export const applyForOffer = asyncHandler(async (req, res) => {
    const { role, id: intern_user_id } = req.user;
    if (role !== "INTERN") {
        return res.status(403).json({ message: "Only interns can apply for offers" });
    }

    const offer = await InternshipOffer.findByPk(req.params.id, {
        include: [{ model: Company, as: "company" }]
    });
    if (!offer) return res.status(404).json({ message: "Offer not found" });
    if (offer.status !== "OPEN") {
        return res.status(400).json({ message: "This offer is no longer open" });
    }

    // Check if intern already has an internship
    const existingInternship = await Internship.findOne({
        where: { intern_user_id }
    });
    if (existingInternship) {
        return res.status(400).json({ message: "You already have an internship assigned" });
    }

    // Check if intern already applied for this offer
    const existingApplication = await Internship.findOne({
        where: {
            intern_user_id,
            company_id: offer.company_id,
            title: offer.title,
            status: "DRAFT"
        }
    });
    if (existingApplication) {
        return res.status(400).json({ message: "You have already applied for this offer" });
    }

    // Create internship in DRAFT status
    const { start_date, end_date } = req.body;
    if (!start_date || !end_date) {
        return res.status(400).json({ message: "start_date and end_date are required" });
    }

    const internship = await Internship.create({
        intern_user_id,
        company_id: offer.company_id,
        supervisor_user_id: null,
        title: offer.title,
        start_date,
        end_date,
        type: offer.type,
        status: "DRAFT"
    });

    res.status(201).json({ message: "Application submitted successfully", internship });
});

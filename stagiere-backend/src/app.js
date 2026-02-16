import express from "express";
import cors from "cors";
import morgan from "morgan";
import { notFound, errorHandler } from "./middleware/error.js";

import authRoutes from "./routes/auth.routes.js";
import usersRoutes from "./routes/users.routes.js";
import companiesRoutes from "./routes/companies.routes.js";
import internshipsRoutes from "./routes/internships.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import weeklyReportsRoutes from "./routes/weeklyReports.routes.js";
import evaluationsRoutes from "./routes/evaluations.routes.js";
import documentsRoutes from "./routes/documents.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import internshipOffersRoutes from "./routes/internshipOffers.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.json({ ok: true, name: "Stagiere API" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/companies", companiesRoutes);
app.use("/api/internships", internshipsRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/weekly-reports", weeklyReportsRoutes);
app.use("/api/evaluations", evaluationsRoutes);
app.use("/api/documents", documentsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/offers", internshipOffersRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

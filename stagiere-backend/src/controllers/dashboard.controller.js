import { User, Company, Internship, Attendance, WeeklyReport, Evaluation } from "../models/index.js";
import { Op } from "sequelize";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
    const { role, id } = req.user;
    let stats = {};

    if (role === "ADMIN") {
        const totalInterns = await User.count({ where: { role: "INTERN" } });
        const companies = await Company.count();
        const totalInternships = await Internship.count();
        const activeInternships = await Internship.count({ where: { status: "ACTIVE" } });
        const totalAttendance = await Attendance.count({ where: { present: 1 } });
        const totalDaysExpected = await Attendance.count();
        const attendanceRate = totalDaysExpected > 0
            ? Math.round((totalAttendance / totalDaysExpected) * 100)
            : 0;
        const reportsSubmitted = await WeeklyReport.count();
        const evaluationsCompleted = await Evaluation.count();
        stats = {
            users: await User.count(),
            totalInterns,
            companies,
            internships: totalInternships,
            activeInternships,
            attendanceRate,
            reportsSubmitted,
            evaluationsCompleted
        };
    } else if (role === "COMPANY") {
        const myInternships = await Internship.findAll({ where: { supervisor_user_id: id }, attributes: ["id"] });
        const internshipIds = myInternships.map((i) => i.id);
        const pendingReports = internshipIds.length
            ? await WeeklyReport.count({ where: { internship_id: { [Op.in]: internshipIds }, status: "SUBMITTED" } })
            : 0;
        stats = {
            internships: myInternships.length,
            pendingReports
        };
    } else if (role === "INTERN") {
        const internship = await Internship.findOne({
            where: { intern_user_id: id },
            include: [{ model: Company, as: "company", attributes: ["name"] }]
        });
        if (internship) {
            const daysPresent = await Attendance.count({ where: { internship_id: internship.id, present: 1 } });
            const reports = await WeeklyReport.count({ where: { internship_id: internship.id } });
            const totalDays = await Attendance.count({ where: { internship_id: internship.id } });
            const attendanceRate = totalDays > 0 ? Math.round((daysPresent / totalDays) * 100) : 0;
            stats = {
                internship: internship.title,
                status: internship.status,
                companyName: internship.company?.name,
                daysPresent,
                reports,
                attendanceRate
            };
        } else {
            stats = { message: "No active internship" };
        }
    }

    res.json(stats);
});

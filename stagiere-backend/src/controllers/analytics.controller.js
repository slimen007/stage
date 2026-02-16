import { Company, Internship, Attendance, Evaluation } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAnalytics = asyncHandler(async (req, res) => {
  const [companies, allInternships, totalAttendance, presentAttendance, evaluations] = await Promise.all([
    Company.findAll({ attributes: ["id", "name"] }),
    Internship.findAll({ attributes: ["id", "company_id", "status"] }),
    Attendance.count(),
    Attendance.count({ where: { present: 1 } }),
    Evaluation.findAll({ attributes: ["technical_score", "communication_score", "discipline_score", "final_score"], raw: true })
  ]);

  const internshipsPerCompany = companies.map((c) => ({
    company_id: c.id,
    company_name: c.name,
    count: allInternships.filter((i) => i.company_id === c.id).length
  })).filter((x) => x.count > 0);

  const attendanceRate = totalAttendance > 0 ? Math.round((presentAttendance / totalAttendance) * 100) : 0;

  let avgTechnical = 0, avgCommunication = 0, avgDiscipline = 0, avgFinal = 0;
  if (evaluations.length > 0) {
    avgTechnical = evaluations.reduce((s, e) => s + Number(e.technical_score || 0), 0) / evaluations.length;
    avgCommunication = evaluations.reduce((s, e) => s + Number(e.communication_score || 0), 0) / evaluations.length;
    avgDiscipline = evaluations.reduce((s, e) => s + Number(e.discipline_score || 0), 0) / evaluations.length;
    avgFinal = evaluations.reduce((s, e) => s + Number(e.final_score || 0), 0) / evaluations.length;
  }

  const internshipsByStatus = {};
  for (const i of allInternships) {
    internshipsByStatus[i.status] = (internshipsByStatus[i.status] || 0) + 1;
  }

  res.json({
    internshipsPerCompany,
    attendanceRate,
    evaluationAverages: {
      avg_technical: Math.round(avgTechnical * 100) / 100,
      avg_communication: Math.round(avgCommunication * 100) / 100,
      avg_discipline: Math.round(avgDiscipline * 100) / 100,
      avg_final: Math.round(avgFinal * 100) / 100
    },
    internshipsByStatus
  });
});

import sequelize from "../config/db.js";
import User from "./User.js";
import Company from "./Company.js";
import Internship from "./Internship.js";
import InternshipOffer from "./InternshipOffer.js";
import Attendance from "./Attendance.js";
import WeeklyReport from "./WeeklyReport.js";
import Evaluation from "./Evaluation.js";
import Document from "./Document.js";

// Associations
User.belongsTo(Company, { foreignKey: "company_id", as: "company" });

Internship.belongsTo(User, { foreignKey: "intern_user_id", as: "intern" });
Internship.belongsTo(User, { foreignKey: "supervisor_user_id", as: "supervisor" });
Internship.belongsTo(Company, { foreignKey: "company_id", as: "company" });

InternshipOffer.belongsTo(Company, { foreignKey: "company_id", as: "company" });

Attendance.belongsTo(Internship, { foreignKey: "internship_id", as: "internship" });
WeeklyReport.belongsTo(Internship, { foreignKey: "internship_id", as: "internship" });
Evaluation.belongsTo(Internship, { foreignKey: "internship_id", as: "internship" });
Document.belongsTo(Internship, { foreignKey: "internship_id", as: "internship" });

export {
  sequelize,
  User,
  Company,
  Internship,
  InternshipOffer,
  Attendance,
  WeeklyReport,
  Evaluation,
  Document
};

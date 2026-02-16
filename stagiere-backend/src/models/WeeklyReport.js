import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const WeeklyReport = sequelize.define("weekly_reports", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  internship_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  week_start: { type: DataTypes.DATEONLY, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  supervisor_comment: { type: DataTypes.TEXT, allowNull: true },
  status: { type: DataTypes.ENUM("SUBMITTED","REVIEWED"), defaultValue: "SUBMITTED" },
  created_at: { type: DataTypes.DATE }
}, { tableName: "weekly_reports", timestamps: false });

export default WeeklyReport;

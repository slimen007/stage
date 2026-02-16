import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Evaluation = sequelize.define("evaluations", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  internship_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, unique: true },
  technical_score: { type: DataTypes.DECIMAL(5,2), defaultValue: 0 },
  communication_score: { type: DataTypes.DECIMAL(5,2), defaultValue: 0 },
  discipline_score: { type: DataTypes.DECIMAL(5,2), defaultValue: 0 },
  final_score: { type: DataTypes.DECIMAL(5,2), defaultValue: 0 },
  feedback: { type: DataTypes.TEXT, allowNull: true },
  created_at: { type: DataTypes.DATE }
}, { tableName: "evaluations", timestamps: false });

export default Evaluation;

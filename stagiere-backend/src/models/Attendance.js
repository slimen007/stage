import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Attendance = sequelize.define("attendance", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  internship_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  day: { type: DataTypes.DATEONLY, allowNull: false },
  present: { type: DataTypes.SMALLINT, allowNull: false },
  validated_by: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
  validated_at: { type: DataTypes.DATE, allowNull: true },
  created_at: { type: DataTypes.DATE }
}, { tableName: "attendance", timestamps: false });

export default Attendance;

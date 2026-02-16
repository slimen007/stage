import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Internship = sequelize.define("internships", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  intern_user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  company_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  supervisor_user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  start_date: { type: DataTypes.DATEONLY, allowNull: false },
  end_date: { type: DataTypes.DATEONLY, allowNull: false },
  type: { type: DataTypes.ENUM("PFE","SUMMER","OBSERVATION"), allowNull: false },
  status: { type: DataTypes.ENUM("DRAFT","ACTIVE","FINISHED","CANCELLED"), defaultValue: "DRAFT" },
  created_at: { type: DataTypes.DATE },
  updated_at: { type: DataTypes.DATE }
}, { tableName: "internships", timestamps: false });

export default Internship;

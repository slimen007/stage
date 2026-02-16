import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Company = sequelize.define("companies", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(160), allowNull: false },
  address: { type: DataTypes.STRING(255) },
  phone: { type: DataTypes.STRING(40) },
  email: { type: DataTypes.STRING(180) },
  is_approved: { type: DataTypes.SMALLINT, defaultValue: 0 },
  created_at: { type: DataTypes.DATE },
  updated_at: { type: DataTypes.DATE }
}, { tableName: "companies", timestamps: false });

export default Company;

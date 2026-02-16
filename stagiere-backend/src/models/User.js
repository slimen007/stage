import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define("users", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  full_name: { type: DataTypes.STRING(120), allowNull: false },
  email: { type: DataTypes.STRING(180), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM("ADMIN", "COMPANY", "INTERN"), allowNull: false },
  company_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
  phone: { type: DataTypes.STRING(40), allowNull: true },
  is_active: { type: DataTypes.SMALLINT, defaultValue: 1 },
  created_at: { type: DataTypes.DATE },
  updated_at: { type: DataTypes.DATE }
}, { tableName: "users", timestamps: false });

export default User;

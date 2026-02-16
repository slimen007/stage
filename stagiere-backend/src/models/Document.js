import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Document = sequelize.define("documents", {
  id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  internship_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  doc_type: { type: DataTypes.ENUM("CONVENTION","REPORT","ATTESTATION","OTHER"), allowNull: false },
  file_path: { type: DataTypes.STRING(255), allowNull: false },
  status: { type: DataTypes.ENUM("PENDING","APPROVED","REJECTED"), defaultValue: "PENDING" },
  uploaded_at: { type: DataTypes.DATE }
}, { tableName: "documents", timestamps: false });

export default Document;

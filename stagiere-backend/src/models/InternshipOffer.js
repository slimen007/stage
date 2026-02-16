import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const InternshipOffer = sequelize.define("internship_offers", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    company_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    title: { type: DataTypes.STRING(200), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    requirements: { type: DataTypes.TEXT, allowNull: true },
    type: { type: DataTypes.ENUM("PFE", "SUMMER", "OBSERVATION"), allowNull: false },
    status: { type: DataTypes.ENUM("OPEN", "CLOSED"), defaultValue: "OPEN" },
    location: { type: DataTypes.STRING(100), allowNull: true },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: "internship_offers", timestamps: false });

export default InternshipOffer;

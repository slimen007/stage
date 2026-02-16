import dotenv from "dotenv";
dotenv.config();

import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD || "",
    {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT || 5432),
        dialect: "postgres",
        logging: console.log,
    }
);

(async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connection successful!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Database connection failed:");
        console.error(error.message);
        if (error.original) console.error("Original error:", error.original.message);
        process.exit(1);
    }
})();

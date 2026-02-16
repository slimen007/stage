import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env from parent directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false,
  }
);

async function viewData() {
  try {
    await sequelize.authenticate();
    console.log("✅ Connecté à la base de données PostgreSQL.");

    // Simple raw query to avoid importing complex models for now
    const [users] = await sequelize.query("SELECT id, name, email, role FROM \"Users\" LIMIT 5");
    console.log("\n👥 Utilisateurs (5 premiers):");
    console.table(users);

    const [offers] = await sequelize.query("SELECT id, title, company_name, location FROM \"InternshipOffers\" LIMIT 5");
    console.log("\n📋 Offres de stage (5 premières):");
    console.table(offers);

  } catch (error) {
    console.error("❌ Erreur:", error.message);
  } finally {
    await sequelize.close();
  }
}

viewData();

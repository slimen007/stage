import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { sequelize } from "./models/index.js";
import { ensureAdmin } from "./seed/ensureAdmin.js";

const PORT = process.env.PORT || 5000;

const start = async () => {
  await sequelize.authenticate();
  console.log("✅ DB connected");

  // Sync models
  await sequelize.sync({ alter: true });
  console.log("✅ Database synced");

  await ensureAdmin();

  app.listen(PORT, () => {
    console.log(`🚀 API running: http://localhost:${PORT}`);
  });
};

start().catch((e) => {
  console.error("❌ Start error:", e.message);
});

import bcrypt from "bcrypt";
import { User } from "../models/index.js";

export const ensureAdmin = async () => {
  const email = process.env.ADMIN_EMAIL || "admin@stagiere.com";
  const password = process.env.ADMIN_PASSWORD || "Admin@12345";

  const admin = await User.findOne({ where: { email } });
  const hash = await bcrypt.hash(password, 10);

  if (!admin) {
    await User.create({
      full_name: "Admin",
      email,
      password_hash: hash,
      role: "ADMIN",
      is_active: 1
    });
    console.log("✅ Admin created:", email);
    return;
  }

  // Fix TEMP_HASH if exists
  if (!admin.password_hash?.startsWith("$2")) {
    admin.password_hash = hash;
    await admin.save();
    console.log("✅ Admin password fixed:", email);
  } else {
    console.log("✅ Admin exists:", email);
  }
};

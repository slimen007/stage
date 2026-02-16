import { User, Company } from "../models/index.js";
import sequelize from "../config/db.js";

async function fix() {
    await sequelize.authenticate();

    const supervisor = await User.findOne({ where: { email: "supervisor@company.com" } });
    const company = await Company.findOne({ where: { email: "tech@company.com" } });

    if (supervisor && company) {
        supervisor.company_id = company.id;
        await supervisor.save();
        console.log(`Updated supervisor ${supervisor.email} with company_id ${company.id}`);
    } else {
        console.log("Supervisor or Company not found");
    }

    process.exit();
}

fix().catch(console.error);

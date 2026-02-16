import { User, Company, Internship } from "../models/index.js";
import bcrypt from "bcrypt";
import sequelize from "../config/db.js";

async function seed() {
    await sequelize.sync();

    const password = await bcrypt.hash("123456", 10);

    // 1. Create Company
    const [company] = await Company.findOrCreate({
        where: { email: "tech@company.com" },
        defaults: {
            name: "Tech Solutions Inc.",
            address: "123 Tech Street",
            phone: "555-0199"
        }
    });
    console.log("Company created: Tech Solutions Inc.");

    // 2. Create Supervisor
    const [supervisor] = await User.findOrCreate({
        where: { email: "supervisor@company.com" },
        defaults: {
            full_name: "John Supervisor",
            password_hash: password,
            role: "COMPANY",
            phone: "555-0101"
        }
    });
    console.log("Supervisor created: supervisor@company.com / 123456");

    // 3. Create Intern
    const [intern] = await User.findOrCreate({
        where: { email: "intern@student.com" },
        defaults: {
            full_name: "Jane Intern",
            password_hash: password,
            role: "INTERN",
            phone: "555-0102"
        }
    });
    console.log("Intern created: intern@student.com / 123456");

    // 4. Create Internship matching them
    await Internship.findOrCreate({
        where: { intern_user_id: intern.id },
        defaults: {
            title: "Full Stack Developer Intern",
            company_id: company.id,
            supervisor_user_id: supervisor.id,
            start_date: "2024-01-01",
            end_date: "2024-06-30",
            type: "PFE",
            status: "ACTIVE"
        }
    });
    console.log("Internship created linking Intern and Supervisor.");

    process.exit();
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});

import { sequelize } from './src/models/index.js';
import User from './src/models/User.js';

async function test() {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        console.log('Models defined:', Object.keys(sequelize.models));

        console.log('Syncing...');
        await sequelize.sync({ force: true }); // Careful: force true to recreate
        console.log('Sync completed.');

        console.log('Checking Users table...');
        const [results] = await sequelize.query('SELECT * FROM users');
        console.log('Users found:', results);

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    } finally {
        await sequelize.close();
    }
}

test();

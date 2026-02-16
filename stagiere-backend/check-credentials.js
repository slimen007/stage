import pg from 'pg';
const { Client } = pg;

const commonPasswords = ['slimen', '', 'postgres', 'admin', 'password', '123456', 'root', 'secret'];
const user = 'postgres';
const host = 'localhost';
const port = 5432;

async function checkConnection() {
    console.log('Testing database connections...');

    for (const password of commonPasswords) {
        console.log(`Trying password: '${password}'...`);
        const client = new Client({
            user,
            host,
            database: 'postgres', // Connect to default database first
            password,
            port,
        });

        try {
            await client.connect();
            console.log(`\nSUCCESS! Connected with password: '${password}'`);
            console.log('Check if stagiere_db exists...');

            const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'stagiere_db'");
            if (res.rows.length > 0) {
                console.log('Database stagiere_db already exists.');
            } else {
                console.log('Database stagiere_db does NOT exist. Creating it...');
                await client.query('CREATE DATABASE stagiere_db');
                console.log('Database stagiere_db created successfully!');
            }

            await client.end();
            process.exit(0); // Success
        } catch (err) {
            console.log(`Failed: ${err.message}`);
            await client.end();
        }
    }

    console.log('\nCould not connect with any common password.');
    process.exit(1);
}

checkConnection();

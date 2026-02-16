import dotenv from 'dotenv';
const result = dotenv.config();
if (result.error) {
    console.error('Dotenv error:', result.error);
} else {
    console.log('Dotenv parsed:', result.parsed);
    console.log('DB_PORT from env:', process.env.DB_PORT);
}

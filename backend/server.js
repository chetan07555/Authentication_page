import { config as configDotenv } from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './database/db.js';
import userRoute from './routes/userRoute.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

// Load environment variables from this file's directory (backend/.env)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
configDotenv({ path: path.join(__dirname, '.env') });

const app = express();
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(cookieParser());
app.use(express.json());
app.use('/user', userRoute);

const PORT = process.env.PORT || 3000;

// Connect to DB then start the server. If DB connection fails, exit.
(async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`server is listening at http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
})();
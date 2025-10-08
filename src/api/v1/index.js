// Load .env variables
import { v1Router } from '../v1/routes/router.js';


// Core modules
import helmet from "helmet";
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import admin from 'firebase-admin'
import { readFile } from 'fs/promises';
import express from 'express';
import initRoute from './routes/initRoute.js'








const app = express();


app.use(helmet());





app.use(cors({
    origin: '*',
    credentials: true,
}));


app.use("/", initRoute);


app.use(cookieParser());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(v1Router);


app.use((req, res, next) => {
    if (req.method === "POST" || req.method === "PUT") {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "Request body is missing" });
        }
    }
    next();
});


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON format' });
    }
    next(err);
});
dotenv.config();



const HOST = process.env.HOST || '0.0.0.0';
const PORT = process.env.PORT || 9003;

app.listen(PORT, HOST, () => {
    `Server is running successfully on PORT ${PORT}`;
    console.log(` Server running at http://${HOST}:${PORT}`);
    console.log(` Server running at http://localhost:${PORT}`);

});

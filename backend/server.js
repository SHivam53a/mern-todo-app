import { setServers } from 'node:dns/promises';
setServers(["1.1.1.1","8.8.8.8"]);


import express from 'express';

import dotenv from 'dotenv';
import todoRoutes from "./routes/todo.route.js";
import { connectDB } from './config/db.js';
import path from 'path';
import cors from 'cors';
const PORT = process.env.PORT || 5000;


dotenv.config();

const app = express();

app.use(express.json());
//app.use(cors());
app.use("/api/",todoRoutes);

const __dirname = path.resolve();

if (process.env.NODE_ENV === "PRODUCTION") {
    app.use(express.static(path.join(__dirname, "../frontend/build"))); 
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
    });
}

app.listen(5000, () => {
  connectDB();
    console.log("Server started at http://localhost:5000");
});
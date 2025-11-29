import express from 'express';
import userRoutes from './routes/user_route.js';
import {createServer} from 'node:http';
import {Server} from 'socket.io';
import 'dotenv/config'; 





import mongoose from 'mongoose';

import cors from 'cors';

import { connectToSocket } from "./controllers/SocketManager.js";

const app=express();
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1",userRoutes);

const server=createServer(app);
const io=connectToSocket(server);

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB successfully!");
    } catch (err) {
        console.error("Error connecting to MongoDB", err);
    }
}

connectDB();
server.listen(8001,()=>{
    console.log("app is running on port 8001")
})
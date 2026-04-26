import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import { createChat, getchat } from '../controller/chat.controller.js';
const chatRoutes = express.Router();
chatRoutes.post("/create" , protect, createChat);
chatRoutes.get("/getchat" , protect, getchat);


export default chatRoutes;
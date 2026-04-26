import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getMessage, sendmessage } from "../controller/message.controller.js"    
 const messageRoutes = express.Router();
messageRoutes.post("/sendmessage", protect, sendmessage);
messageRoutes.get("/:chatId",protect, getMessage)
export default messageRoutes
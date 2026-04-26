import express from "express";
import { getMe, login, register } from "../controller/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import multer from "multer";
const Authroutes = express.Router();

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

Authroutes.post("/register", upload.single("profileImage"), register);
Authroutes.post("/login", login);
Authroutes.get("/me", protect, getMe);
// Authroutes.get("/user",)
export default Authroutes;

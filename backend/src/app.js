import express from "express";
import Authroutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import chatRoutes from "./routes/chat.routes.js";
import cors from "cors";
import messageRoutes from "./routes/message.routes.js";

const app = express();
 const server = createServer(app);


app.use(cors({
  origin: "http://localhost:5173",
credentials:true,
methods: 'GET,POST'
}));



app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", Authroutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message" , messageRoutes)

export default server;
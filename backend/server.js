import dotenv from "dotenv";
dotenv.config();
import server from "./src/app.js";
import ConnectDB from "./src/config/db.js";
import { Server } from "socket.io";

ConnectDB();
export const io = new Server(server);
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("server disconnected");
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

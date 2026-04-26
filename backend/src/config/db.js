import mongoose from "mongoose";
import config from "./config.js";

async function ConnectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Server is Connect to db");
  } catch (error) {
      console.log("DB error", error);
  process.exit(1);
  }
}

export default ConnectDB;


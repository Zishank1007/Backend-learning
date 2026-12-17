
import dns from "node:dns";
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

// Use Google DNS for MongoDB SRV resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      process.env.MONGODB_URI,
      {
        dbName: DB_NAME,
        serverSelectionTimeoutMS: 10000,
      }
    );

    console.log(
      `MongoDB connected successfully! DB HOST: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB connection FAILED:", error);
    process.exit(1);
  }
};

export default connectDB;

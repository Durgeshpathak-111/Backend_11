import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    console.log("1. URI exists:", !!process.env.MONGODB_URI);
    console.log(
      "2. URI starts with:",
      process.env.MONGODB_URI?.substring(0, 14)
    );

    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );

    console.log(
      `3. MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.log("❌ MONGODB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
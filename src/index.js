import dotenv from "dotenv";
import express from "express";
import connectDB from "./db/index.js";

dotenv.config();

const app = express();

console.log("ENV loaded:", !!process.env.MONGODB_URI);
console.log("PORT:", process.env.PORT);

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`4. Server running on port ${process.env.PORT}`);
});
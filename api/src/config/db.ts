import mongoose from "mongoose";

import { env } from "./env.js";

/**
 * Connects to the MongoDB database using Mongoose.
 */
export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    process.exit(1);
  }
};

/**
 * Disconnects from the MongoDB database.
 */
export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected gracefully.");
  } catch (error) {
    console.error("Error disconnecting from MongoDB:", error);
  }
};

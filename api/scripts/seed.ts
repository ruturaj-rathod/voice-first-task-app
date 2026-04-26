import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

import { connectDB, disconnectDB } from "../src/config/db.js";
import { User } from "../src/models/user.js";
import { Task } from "../src/models/task.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, "../data");

// Helper to parse CSV manually
const parseCSV = (filepath: string) => {
  const content = fs.readFileSync(filepath, "utf8").trim();
  const lines = content.split("\n").map((l) => l.trim()).filter((l) => l);
  const header = lines[0].split(",");
  const data = lines.slice(1).map((line) => {
    // Basic CSV parser assuming no commas inside values
    const values = line.split(",");
    const obj: any = {};
    header.forEach((h, i) => {
      obj[h] = values[i];
    });
    return obj;
  });
  return data;
};

const runSeeder = async () => {
  try {
    await connectDB();
    console.log("Connected to DB...");

    console.log("Clearing existing collections...");
    await User.deleteMany({});
    await Task.deleteMany({});

    console.log("Reading CSV data...");
    const usersData = parseCSV(path.join(dataDir, "users.csv"));
    const tasksData = parseCSV(path.join(dataDir, "tasks.csv"));

    console.log(`Found ${usersData.length} users and ${tasksData.length} tasks.`);

    const userMap: Record<string, string> = {};

    console.log("Inserting users...");
    for (const u of usersData) {
      const hashedPassword = await bcrypt.hash(u.password, 10);
      const newUser = await User.create({
        name: u.name,
        email: u.email,
        password: hashedPassword,
      });
      userMap[u.id] = newUser._id.toString();
    }

    console.log("Inserting tasks...");
    const taskDocs = tasksData.map((t) => ({
      title: t.title,
      description: t.description,
      dueDate: t.dueDate ? new Date(t.dueDate) : null,
      createdBy: new mongoose.Types.ObjectId(userMap[t.userId]),
      status: t.status,
      completedAt: t.completedAt ? new Date(t.completedAt) : null,
    }));

    await Task.insertMany(taskDocs);

    console.log("Seeding completed successfully!");
  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await disconnectDB();
    process.exit(0);
  }
};

runSeeder();

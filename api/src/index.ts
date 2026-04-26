import express, { Request, Response } from "express";
import cors from "cors";

import { connectDB, disconnectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/error.js";

// Routes
import aiRoutes from "./routes/ai.js";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/task.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api", (_req: Request, res: Response) => {
  res.json({ status: "ok", environment: env.NODE_ENV });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);

app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const server = app.listen(env.PORT, () => {
    console.log(
      `🚀 Server is listening on port ${env.PORT} in ${env.NODE_ENV} mode.`,
    );
  });

  // Handle graceful shutdown
  const shutdown = async () => {
    console.log("\n🛑 Shutting down server...");
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
};

startServer();

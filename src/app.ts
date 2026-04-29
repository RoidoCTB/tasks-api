import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (_, res) => {
  res.json({ status: "ok", app: process.env.APP_NAME, timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/auth/v1", authRoutes);
app.use("/api/tasks/v1", taskRoutes);

// 404 handler
app.use((_, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

export default app;

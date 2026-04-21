import express from "express";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import jobRoutes from "./routes/jobs.js";
import eventRoutes from "./routes/events.js";
import educationRoutes from "./routes/education.js";
import networkingRoutes from "./routes/networking.js";
import matrimonyRoutes from "./routes/matrimony.js";
import assistantRoutes from "./routes/assistant.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin not allowed by CORS: ${origin}`));
    },
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "samaaj-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/networking", networkingRoutes);
app.use("/api/matrimony", matrimonyRoutes);
app.use("/api/assistant", assistantRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

import express from "express";
import cors from "cors";
import helmet from "helmet";
import analyzeRoutes from "./routes/analyzeRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(apiLimiter);

app.get("/api/test", (_req, res) => {
  console.log("GET /api/test called");
  res.json({ message: "Backend is working" });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "AI Exam Cheating Detector API" });
});

app.use("/api/analyze", analyzeRoutes);
app.use("/api/history", historyRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

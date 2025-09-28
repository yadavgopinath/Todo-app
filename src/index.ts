import 'dotenv/config';
import express from "express";
import path from "path";
import mongoose from "mongoose";

import todoRoutes from "./routes/todoRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const mongoURI = process.env.MONGO_URI as string;

const app = express();

// Middleware
app.use(express.json());

// Serve static frontend (public folder)
app.use(express.static(path.join(process.cwd(), "public")));

// Routes
app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);

// Health check (for Render)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// MongoDB + Start server
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    const PORT = process.env.PORT || 3000; // Render will inject PORT
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB", err);
  });

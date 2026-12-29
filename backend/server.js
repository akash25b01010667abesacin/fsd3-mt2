import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { connectDatabase } from "./config/db.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import itemRoutes from "./routes/item.routes.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.status(mongoose.connection.readyState === 1 ? 200 : 503).json({
    status: mongoose.connection.readyState === 1 ? "ok" : "database unavailable"
  });
});
app.use("/api/items", itemRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(error.errors).map((entry) => entry.message)
    });
  }
  if (error instanceof mongoose.Error.CastError || error instanceof SyntaxError) {
    return res.status(400).json({ message: "Invalid request data" });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: "A report with this value already exists" });
  }
  console.error(error);
  res.status(500).json({ message: "Internal server error" });
});

try {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Campus Lost and Found API listening on port ${port}`);
  });
} catch (error) {
  console.error("Unable to start the API:", error.message);
  process.exitCode = 1;
}

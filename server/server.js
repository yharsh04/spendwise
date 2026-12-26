import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import transactionRoutes from "./routes/transactions.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "SpendWise API" });
});

app.use("/api/transactions", transactionRoutes);
app.use(notFound);
app.use(errorHandler);

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/spendwise")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`SpendWise API running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });

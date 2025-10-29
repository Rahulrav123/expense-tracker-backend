import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import expenseRoutes from "./routes/expenses.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Use expense routes
app.use("/api/expenses", expenseRoutes);

// ✅ Root test route
app.get("/", (req, res) => {
  res.send("Expense Tracker API is running ✅");
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

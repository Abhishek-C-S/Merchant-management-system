const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");

// Routes
const authRoute = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const merchantRoutes = require("./routes/merchantRoutes");

const app = express();

// Connect Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Merchant Management API Running",
  });
});

// API Routes
app.use("/api/auth", authRoute);
app.use("/api/categories", categoryRoutes);
app.use("/api/merchants", merchantRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
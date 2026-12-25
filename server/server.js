const authRoutes = require("./routes/authRoutes");
console.log("Auth routes loaded");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.get("/api/auth/test-direct", (req, res) => {
  res.json({ message: "Direct route working" });
});

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CareerConnect API is running"
  });
});

const PORT = 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

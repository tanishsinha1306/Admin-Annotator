const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const dataRoutes = require("./routes/dataRoutes");
const datasetRoutes = require("./routes/datasetRoutes");
const agreementRoutes = require("./routes/agreementRoutes");
const kappaHistoryRoutes = require("./routes/kappaHistoryRoutes");


const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("Server is Running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/data", dataRoutes);
app.use("/api/dataset", datasetRoutes);
app.use("/api/agreement", agreementRoutes);
app.use("/api/kappa-history", kappaHistoryRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
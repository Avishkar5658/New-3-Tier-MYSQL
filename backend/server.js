
require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const client = require("prom-client");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

// ---------- Prometheus Monitoring ----------
const register = new client.Registry();

client.collectDefaultMetrics({
  register
});

// ---------- Middleware ----------
app.use(cors());
app.use(express.json({ limit: "20kb" }));

// ---------- Prometheus Metrics Endpoint ----------
app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    console.error("Metrics error:", err.message);
    res.status(500).end("Unable to collect metrics");
  }
});

// ---------- API ----------
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(500).json({
      status: "error",
      database: "not connected"
    });
  }
});

app.use("/api/treks", require("./routes/treks"));
app.use("/api/bookings", require("./routes/bookings"));

app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found." });
});

// ---------- Frontend ----------
app.use(express.static(path.join(__dirname, "..", "frontend")));

// ---------- Error Handler ----------
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({
    error: "Something went wrong on the server."
  });
});

// ---------- Start Server ----------
app.listen(PORT, async () => {
  console.log(`🌄 ExploreWithUs running at http://localhost:${PORT}`);

  try {
    await pool.query("SELECT 1");
    console.log("✅ MySQL connected");
  } catch (err) {
    console.error("❌ MySQL connection failed:", err.message);
    console.error("   Check your backend/.env file and make sure MySQL is running.");
  }
});

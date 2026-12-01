require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "20kb" }));

// ---------- API ----------
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(500).json({ status: "error", database: "not connected" });
  }
});

app.use("/api/treks", require("./routes/treks"));
app.use("/api/bookings", require("./routes/bookings"));

app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found." });
});

// ---------- Frontend (served by the same server) ----------
app.use(express.static(path.join(__dirname, "..", "frontend")));

// ---------- Error handler ----------
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Something went wrong on the server." });
});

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

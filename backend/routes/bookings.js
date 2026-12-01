const express = require("express");
const pool = require("../db");

const router = express.Router();

// POST /api/bookings   { trekId, fullName, mobile, people }
router.post("/", async (req, res, next) => {
  try {
    const trekId = Number(req.body.trekId);
    const fullName = String(req.body.fullName || "").trim();
    const mobile = String(req.body.mobile || "").trim();
    const people = Number(req.body.people);

    // ---- Validation (never trust the browser) ----
    if (!Number.isInteger(trekId) || trekId < 1) {
      return res.status(400).json({ error: "Please select a valid trek." });
    }
    if (fullName.length < 2 || fullName.length > 100) {
      return res.status(400).json({ error: "Please enter your full name." });
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({ error: "Mobile number must be exactly 10 digits." });
    }
    if (!Number.isInteger(people) || people < 1 || people > 20) {
      return res.status(400).json({ error: "Number of people must be between 1 and 20." });
    }

    // ---- Price is calculated on the server from the database ----
    const [treks] = await pool.query(
      "SELECT id, name, price FROM treks WHERE id = ? AND is_active = 1",
      [trekId]
    );
    if (treks.length === 0) {
      return res.status(404).json({ error: "This trek is not available." });
    }

    const totalPrice = Number(treks[0].price) * people;

    const [result] = await pool.query(
      `INSERT INTO bookings (trek_id, full_name, mobile, num_people, total_price)
       VALUES (?, ?, ?, ?, ?)`,
      [trekId, fullName, mobile, people, totalPrice]
    );

    res.status(201).json({
      message: "Booking successful!",
      bookingId: result.insertId,
      trek: treks[0].name,
      people,
      totalPrice,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/bookings   (admin only - send header "x-admin-key")
router.get("/", async (req, res, next) => {
  try {
    const adminKey = process.env.ADMIN_KEY;
    if (!adminKey || req.get("x-admin-key") !== adminKey) {
      return res.status(401).json({ error: "Unauthorized." });
    }

    const [rows] = await pool.query(
      `SELECT b.id, t.name AS trek, t.trek_date AS trekDate,
              b.full_name AS fullName, b.mobile, b.num_people AS people,
              b.total_price AS totalPrice, b.status, b.created_at AS createdAt
         FROM bookings b
         JOIN treks t ON t.id = b.trek_id
        ORDER BY b.created_at DESC`
    );

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;

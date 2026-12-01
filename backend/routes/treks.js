const express = require("express");
const pool = require("../db");

const router = express.Router();

const COLUMNS = `
  id,
  name,
  start_location AS startLocation,
  destination,
  trek_date AS trekDate,
  duration,
  price,
  difficulty,
  image_url AS imageUrl
`;

// GET /api/treks?difficulty=easy&search=raj
router.get("/", async (req, res, next) => {
  try {
    const where = ["is_active = 1"];
    const params = [];

    const difficulty = String(req.query.difficulty || "").toLowerCase();
    if (["easy", "moderate", "difficult"].includes(difficulty)) {
      where.push("difficulty = ?");
      params.push(difficulty);
    }

    const search = String(req.query.search || "").trim();
    if (search) {
      where.push("(name LIKE ? OR destination LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    const [rows] = await pool.query(
      `SELECT ${COLUMNS} FROM treks WHERE ${where.join(" AND ")} ORDER BY trek_date ASC`,
      params
    );

    res.json(rows.map((r) => ({ ...r, price: Number(r.price) })));
  } catch (err) {
    next(err);
  }
});

// GET /api/treks/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ error: "Invalid trek id." });
    }

    const [rows] = await pool.query(
      `SELECT ${COLUMNS} FROM treks WHERE id = ? AND is_active = 1`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Trek not found." });
    }

    res.json({ ...rows[0], price: Number(rows[0].price) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

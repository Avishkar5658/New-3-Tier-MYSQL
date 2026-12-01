
// Creates the database, tables and sample data from database/schema.sql
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

(async () => {
  let connection;

  try {
    const sql = fs.readFileSync(
      path.join(__dirname, "..", "..", "database", "schema.sql"),
      "utf8"
    );

    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "db",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      multipleStatements: true,
      allowPublicKeyRetrieval: true,
    });

    await connection.query(sql);
    await connection.end();

    console.log("✅ Database 'explorewithus' is ready (tables + sample treks created).");
  } catch (err) {
    console.error("❌ Database setup failed:", err.message);

    if (connection) {
      await connection.end().catch(() => {});
    }

    process.exit(1);
  }
})();

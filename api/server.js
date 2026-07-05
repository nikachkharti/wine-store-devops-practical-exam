const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      status: "OK",
      service: "wine-store-api",
      database: "connected"
    });
  } catch (error) {
    res.status(500).json({
      status: "ERROR",
      service: "wine-store-api",
      database: "not connected"
    });
  }
});

app.get("/api/wines", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, type, region, price FROM wines ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      error: "Could not load wines"
    });
  }
});

app.post("/api/orders", async (req, res) => {
  const { customerName, wineId } = req.body;

  if (!customerName || !wineId) {
    return res.status(400).json({
      error: "customerName and wineId are required"
    });
  }

  try {
    const wineResult = await pool.query(
      "SELECT id FROM wines WHERE id = $1",
      [wineId]
    );

    if (wineResult.rows.length === 0) {
      return res.status(404).json({
        error: "Wine not found"
      });
    }

    const orderResult = await pool.query(
      "INSERT INTO orders (customer_name, wine_id) VALUES ($1, $2) RETURNING id, customer_name, wine_id, created_at",
      [customerName, wineId]
    );

    res.status(201).json({
      message: "Order created",
      order: orderResult.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      error: "Could not create order"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Wine Store API is running on port ${PORT}`);
});

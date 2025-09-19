const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

// ---- Kết nối DB ----
const db = new sqlite3.Database("./products.db");

db.serialize(() => {
  db.run(
    "CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, price REAL)"
  );
});

// ---- API ----
app.get("/products", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/products", (req, res) => {
  const { name, price } = req.body;
  db.run(
    "INSERT INTO products (name, price) VALUES (?, ?)",
    [name, price],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, price });
    }
  );
});

app.put("/products/:id", (req, res) => {
  const { name, price } = req.body;
  db.run(
    "UPDATE products SET name=?, price=? WHERE id=?",
    [name, price, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: req.params.id, name, price });
    }
  );
});

app.delete("/products/:id", (req, res) => {
  db.run("DELETE FROM products WHERE id=?", req.params.id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deletedId: req.params.id });
  });
});

app.listen(port, () => {
  console.log(`✅ Server chạy tại http://localhost:${port}`);
});

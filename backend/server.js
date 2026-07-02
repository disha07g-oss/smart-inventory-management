const express = require("express");
const cors = require("cors");
const { analyzeProduct } = require("./ai");

const app = express();

app.use(cors());
app.use(express.json());

let products = [];

app.get("/products", (req, res) => {
  const updatedProducts = products.map(analyzeProduct);
  res.json(updatedProducts);
});

app.post("/products", (req, res) => {
  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    quantity: Number(req.body.quantity),
    price: Number(req.body.price),
  };

  products.push(newProduct);

  res.json({
    success: true,
    product: newProduct,
  });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
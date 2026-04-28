const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/productos", productRoutes);
app.use("/api/carrito", cartRoutes);

app.get("/", (req, res) => {
  res.send("API CrewPro Tech funcionando 🚀");
});

module.exports = app;
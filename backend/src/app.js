const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv")

const authRoutes = require('./config/routes/auth.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/farms", require("./config/routes/farm.routes"));
app.use("/api/crops", require("./config/routes/crop.routes"));
app.use("/api/harvests", require("./config/routes/harvest.routes"));
app.use("/api/transports", require("./config/routes/transport.routes"));
app.use("/api/products", require("./config/routes/product.routes"));
app.use("/api/orders", require("./config/routes/order.routes"));


app.get("/", (req, res) => {
  res.json({ message: "UmojaAgri API Running" });
});


module.exports = app;

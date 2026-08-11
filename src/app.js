require("dotenv").config();

const express = require("express");
const pool = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();
const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

app.use("/api/products", productRoutes);
app.use(errorHandler);

pool.query("SELECT NOW()")
  .then(() => {
    console.log("PostgreSQL connected successfully");
  })
  .catch((error) => {
    console.error("PostgreSQL connection failed:", error.message);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
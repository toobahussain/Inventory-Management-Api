const express = require("express");

const {
  addProduct,
  getProducts,
  editProduct,
  removeProduct,
} = require("../controllers/productController");

const validateProductId = require("../middleware/validateProductId");
const validateProduct = require("../middleware/validateProduct");

const router = express.Router();

router.post("/", validateProduct, addProduct);
router.get("/", getProducts);
router.put(
  "/:id",
  validateProductId,
  validateProduct,
  editProduct
);
router.delete("/:id", validateProductId, removeProduct);

module.exports = router;
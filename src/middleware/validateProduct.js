const validateProduct = (req, res, next) => {
  const { name, sku, quantity, price, category } = req.body;

  // Name validation
  if (
    name === undefined ||
    typeof name !== "string" ||
    name.trim() === ""
  ) {
    return res.status(400).json({
      success: false,
      message: "Name is required and must be a non-empty string",
    });
  }

  // Quantity validation
  if (
    quantity === undefined ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be a non-negative integer",
    });
  }

  // Price validation
  if (
    price === undefined ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Price must be a number greater than 0",
    });
  }

  // SKU validation
  if (
    sku !== undefined &&
    sku !== null &&
    typeof sku !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "SKU must be a string",
    });
  }

  // Category validation
  if (
    category !== undefined &&
    category !== null &&
    typeof category !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Category must be a string",
    });
  }

  next();
};

module.exports = validateProduct;
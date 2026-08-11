const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // Duplicate SKU
  if (err.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "SKU already exists",
    });
  }

  // PostgreSQL CHECK constraint violation
  if (err.code === "23514") {
    return res.status(400).json({
      success: false,
      message: "Product data violates a database constraint",
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

module.exports = errorHandler;
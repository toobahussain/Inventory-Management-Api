const validateProductId = (req, res, next) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({
      success: false,
      message: "Product ID must be a valid number",
    });
  }

  next();
};

module.exports = validateProductId;
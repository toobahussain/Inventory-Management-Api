const {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} = require("../models/productModel");

const addProduct = async (req, res, next) => {
  try {
    const { name, sku, quantity, price, category } = req.body;

    const product = await createProduct(
      name,
      sku,
      quantity,
      price,
      category
    );

    const response = {
      success: true,
      message: "Product created successfully",
      product,
    };

    if (quantity < 5) {
      response.warning = "Low stock: quantity is below 5";
    }

    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const products = await getAllProducts();

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    next(error);
  }
};

const editProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, sku, quantity, price, category } = req.body;

    const product = await updateProduct(
      id,
      name,
      sku,
      quantity,
      price,
      category
    );

    // Product doesn't exist
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Log inventory update
    console.log(
      `Inventory updated: Product ID ${id}, Quantity: ${quantity}`
    );

    const response = {
      success: true,
      message: "Product updated successfully",
      product,
    };

    // Low stock warning
    if (quantity < 5) {
      response.warning = "Low stock: quantity is below 5";
    }

    res.status(200).json(response);
  } 
    catch (error) {
  next(error);
}
};

const removeProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await deleteProduct(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
      next(error);

  }
};

module.exports = {
  addProduct,
  getProducts,
  editProduct,
  removeProduct,
};
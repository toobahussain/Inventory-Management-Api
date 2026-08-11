const pool = require("../config/db");

const createProduct = async (name, sku, quantity, price, category) => {
  const query = `
    INSERT INTO products (name, sku, quantity, price, category)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, sku, quantity, price, category, created_at, updated_at
  `;

  const values = [name, sku, quantity, price, category];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const getAllProducts = async () => {
  const query = `
    SELECT
      id,
      name,
      sku,
      quantity,
      price,
      category,
      created_at,
      updated_at
    FROM products
    ORDER BY id ASC
  `;

  const result = await pool.query(query);

  return result.rows;
};

const updateProduct = async (
  id,
  name,
  sku,
  quantity,
  price,
  category
) => {
  const query = `
    UPDATE products
    SET
      name = $1,
      sku = $2,
      quantity = $3,
      price = $4,
      category = $5,
      updated_at = NOW()
    WHERE id = $6
    RETURNING
      id,
      name,
      sku,
      quantity,
      price,
      category,
      created_at,
      updated_at
  `;

  const values = [
    name,
    sku,
    quantity,
    price,
    category,
    id,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const deleteProduct = async (id) => {
  const query = `
    DELETE FROM products
    WHERE id = $1
    RETURNING
      id,
      name,
      sku,
      quantity,
      price,
      category
  `;

  const values = [id];

  const result = await pool.query(query, values);

  return result.rows[0];
};

module.exports = {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
};
# Inventory Management API

A RESTful Inventory Management API built with **Node.js, Express.js, and PostgreSQL**. The API provides CRUD operations for products with input validation, business-rule enforcement, parameterized SQL queries, low-stock warnings, inventory update logging, database constraints, and indexed columns for improved performance.

## Features

* Create, read, update, and delete products
* PostgreSQL database integration
* Parameterized SQL queries to prevent SQL injection
* Product input validation
* Prevent negative inventory quantities
* Validate that product price is greater than `0`
* Unique SKU enforcement
* Low-stock warning when quantity is below `5`
* Inventory update logging
* Automatic `created_at` timestamp
* Automatic `updated_at` timestamp on product updates
* Database-level `CHECK` constraints
* Index on `category`
* Explicit column selection instead of `SELECT *`
* Centralized error handling
* Proper HTTP status codes

---

## Technologies Used

* **Node.js**
* **Express.js**
* **PostgreSQL**
* **JavaScript**
* **pg** — PostgreSQL client for Node.js
* **dotenv** — Environment variable management
* **Nodemon** — Development server auto-restart
* **Postman** — API testing

---

## Project Structure

```text
inventory-management-api/
│
├── database/
│   └── schema.sql
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── validateProduct.js
│   │   └── validateProductId.js
│   │
│   ├── models/
│   │   └── productModel.js
│   │
│   ├── routes/
│   │   └── productRoutes.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

---

## Architecture

The project follows a layered backend architecture:

```text
Client / Postman
       │
       ▼
    Routes
       │
       ▼
  Middleware
       │
       ▼
  Controllers
       │
       ▼
    Models
       │
       ▼
  PostgreSQL
```

### Responsibilities

**Routes**

* Define API endpoints
* Connect URLs to controllers

**Middleware**

* Validate request data
* Validate product IDs
* Handle errors centrally

**Controllers**

* Handle HTTP requests and responses
* Apply business logic
* Call model functions

**Models**

* Execute PostgreSQL queries
* Handle database operations

**Database**

* Store product information
* Enforce database constraints and indexes

---

## Database Schema

The API uses a PostgreSQL database named:

```text
inventory_db
```

### `products` Table

| Column       | Type      | Constraints             |
| ------------ | --------- | ----------------------- |
| `id`         | SERIAL    | Primary Key             |
| `name`       | VARCHAR   | NOT NULL                |
| `sku`        | VARCHAR   | UNIQUE                  |
| `quantity`   | INTEGER   | NOT NULL, >= 0          |
| `price`      | NUMERIC   | NOT NULL, > 0           |
| `category`   | VARCHAR   | Optional                |
| `created_at` | TIMESTAMP | DEFAULT NOW()           |
| `updated_at` | TIMESTAMP | Updated on modification |

### Indexes

An index is created on:

```text
category
```

The `sku` column has a `UNIQUE` constraint, which automatically provides an index for efficient uniqueness checks and lookups.

---

## Business Rules

### 1. Quantity

Product quantity cannot be negative.

```text
quantity >= 0
```

Examples:

```text
10  → Valid
0   → Valid
-1  → Invalid
```

### 2. Price

Product price must be greater than zero.

```text
price > 0
```

Examples:

```text
1000   → Valid
10.50  → Valid
0      → Invalid
-500   → Invalid
```

### 3. Unique SKU

Every SKU must be unique.

```text
LAP-001 → Valid
LAP-002 → Valid
LAP-001 → Duplicate
```

### 4. Low Stock Warning

If:

```text
quantity < 5
```

the API still allows the product to be created or updated, but returns a warning.

Example:

```json
{
  "success": true,
  "message": "Product created successfully",
  "warning": "Low stock: quantity is below 5"
}
```

### 5. Inventory Update Logging

Whenever a product is updated, the API logs the inventory update to the console.

Example:

```text
Inventory updated: Product ID 1, Quantity: 3
```

---

# API Endpoints

Base URL:

```text
http://localhost:5000
```

---

## 1. Create Product

### Request

```http
POST /api/products
```

### Body

```json
{
  "name": "Laptop",
  "sku": "LAP-001",
  "quantity": 10,
  "price": 85000,
  "category": "Electronics"
}
```

### Response

```json
{
  "success": true,
  "message": "Product created successfully",
  "product": {
    "id": 1,
    "name": "Laptop",
    "sku": "LAP-001",
    "quantity": 10,
    "price": "85000",
    "category": "Electronics",
    "created_at": "2026-08-11T10:00:00.000Z",
    "updated_at": null
  }
}
```

### Status Code

```text
201 Created
```

---

## 2. Get All Products

### Request

```http
GET /api/products
```

### Response

```json
{
  "success": true,
  "count": 2,
  "products": [
    {
      "id": 1,
      "name": "Laptop",
      "sku": "LAP-001",
      "quantity": 10,
      "price": "85000",
      "category": "Electronics",
      "created_at": "2026-08-11T10:00:00.000Z",
      "updated_at": null
    },
    {
      "id": 2,
      "name": "USB Cable",
      "sku": "USB-001",
      "quantity": 3,
      "price": "500",
      "category": "Accessories",
      "created_at": "2026-08-11T10:05:00.000Z",
      "updated_at": null
    }
  ]
}
```

### Status Code

```text
200 OK
```

---

## 3. Update Product

### Request

```http
PUT /api/products/:id
```

Example:

```http
PUT /api/products/1
```

### Body

```json
{
  "name": "Gaming Laptop",
  "sku": "LAP-001",
  "quantity": 8,
  "price": 120000,
  "category": "Electronics"
}
```

### Response

```json
{
  "success": true,
  "message": "Product updated successfully",
  "product": {
    "id": 1,
    "name": "Gaming Laptop",
    "sku": "LAP-001",
    "quantity": 8,
    "price": "120000",
    "category": "Electronics",
    "created_at": "2026-08-11T10:00:00.000Z",
    "updated_at": "2026-08-11T10:15:00.000Z"
  }
}
```

### Status Code

```text
200 OK
```

---

## 4. Delete Product

### Request

```http
DELETE /api/products/:id
```

Example:

```http
DELETE /api/products/1
```

### Response

```json
{
  "success": true,
  "message": "Product deleted successfully",
  "product": {
    "id": 1,
    "name": "Gaming Laptop",
    "sku": "LAP-001",
    "quantity": 8,
    "price": "120000",
    "category": "Electronics"
  }
}
```

### Status Code

```text
200 OK
```

---

# Validation & Error Responses

## Negative Quantity

Request:

```json
{
  "name": "Mouse",
  "sku": "MOU-001",
  "quantity": -2,
  "price": 1000,
  "category": "Electronics"
}
```

Response:

```json
{
  "success": false,
  "message": "Quantity must be a non-negative integer"
}
```

Status:

```text
400 Bad Request
```

---

## Invalid Price

Request:

```json
{
  "name": "Mouse",
  "sku": "MOU-002",
  "quantity": 10,
  "price": 0,
  "category": "Electronics"
}
```

Response:

```json
{
  "success": false,
  "message": "Price must be a number greater than 0"
}
```

Status:

```text
400 Bad Request
```

---

## Duplicate SKU

Response:

```json
{
  "success": false,
  "message": "SKU already exists"
}
```

Status:

```text
409 Conflict
```

---

## Product Not Found

Response:

```json
{
  "success": false,
  "message": "Product not found"
}
```

Status:

```text
404 Not Found
```

---

## Invalid Product ID

Example:

```http
DELETE /api/products/abc
```

Response:

```json
{
  "success": false,
  "message": "Product ID must be a valid number"
}
```

Status:

```text
400 Bad Request
```

---

# SQL Security

All database operations use **parameterized queries**.

Example:

```sql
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
WHERE id = $1;
```

Values are supplied separately rather than directly inserted into the SQL query.

This helps protect the application from **SQL injection attacks**.

The project also avoids:

```sql
SELECT *
```

and explicitly selects the required columns.

---

# Installation

## 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/inventory-management-api.git
```

Navigate into the project:

```bash
cd inventory-management-api
```

---

## 2. Install dependencies

```bash
npm install
```

---

## 3. Create PostgreSQL Database

Create a PostgreSQL database named:

```text
inventory_db
```

Then execute the SQL in:

```text
database/schema.sql
```

---

## 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=inventory_db
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_PORT=5432
```

Replace:

```text
YOUR_POSTGRES_PASSWORD
```

with your PostgreSQL password.

---

## 5. Start the Server

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

The server will run at:

```text
http://localhost:5000
```

---

# Testing

The API can be tested using **Postman** or another API testing tool.

Recommended test cases:

* Create a valid product
* Create a product with negative quantity
* Create a product with price `0`
* Create a product with a duplicate SKU
* Create a low-stock product
* Get all products
* Update a product
* Update a product with invalid quantity
* Update a product with invalid price
* Update a non-existent product
* Delete a product
* Delete a non-existent product
* Send an invalid product ID

---

# Security & Performance Considerations

The project implements the following practices:

* Parameterized PostgreSQL queries
* Input validation before database operations
* Database-level constraints
* Unique SKU constraint
* Indexed category column
* Explicit column selection
* Centralized error handling
* Environment variables for database credentials
* `.env` excluded from Git

---

# Future Improvements

Possible future enhancements include:

* Pagination for product listing
* Filtering by category
* Searching products by name or SKU
* Sorting products by price or quantity
* Authentication and authorization
* API rate limiting
* Request logging middleware
* Automated unit and integration tests
* Docker support
* API documentation using Swagger/OpenAPI

---

# Author

**Tooba**


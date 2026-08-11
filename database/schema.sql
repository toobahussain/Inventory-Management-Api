CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    sku VARCHAR UNIQUE,
    quantity INTEGER NOT NULL,
    price NUMERIC NOT NULL,
    category VARCHAR,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP,

    CONSTRAINT products_quantity_non_negative
        CHECK (quantity >= 0),

    CONSTRAINT products_price_positive
        CHECK (price > 0)
);

CREATE INDEX idx_products_category
ON products(category);
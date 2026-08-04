CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS product_vectors (
    id SERIAL PRIMARY KEY,
    sku TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    embedding vector(3)
);

INSERT INTO product_vectors (sku, name, description, category, embedding)
VALUES
    ('SKU-1001', 'Wireless Noise-Cancelling Headphones', 'Immersive audio and active noise cancellation.', 'Electronics', '[0.9, 0.3, 0.1]'),
    ('SKU-1002', 'Ergonomic Office Chair', 'Comfortable chair with ergonomic support.', 'Furniture', '[0.1, 0.8, 0.2]'),
    ('SKU-1003', 'Smart Fitness Watch', 'Tracks health and workout metrics.', 'Wearables', '[0.2, 0.6, 0.9]')
ON CONFLICT (sku) DO NOTHING;

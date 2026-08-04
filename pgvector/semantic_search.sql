SELECT sku, name, category,
       1 - (embedding <=> '[0.8, 0.3, 0.2]') AS similarity
FROM product_vectors
ORDER BY embedding <=> '[0.8, 0.3, 0.2]'
LIMIT 5;

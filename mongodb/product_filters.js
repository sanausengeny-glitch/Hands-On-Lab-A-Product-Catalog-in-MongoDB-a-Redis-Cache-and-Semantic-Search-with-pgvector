use ecommerce;

// Find products in a category with stock above a threshold
printjson(db.products.find(
  { category: 'Electronics', stock: { $gt: 20 } },
  { _id: 0, sku: 1, name: 1, price: 1, stock: 1 }
).toArray());

// Find products tagged as wireless or comfort
printjson(db.products.find(
  { tags: { $in: ['wireless', 'comfort'] } },
  { _id: 0, sku: 1, name: 1, tags: 1 }
).toArray());

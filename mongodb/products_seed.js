use ecommerce;

db.products.insertMany([
  {
    sku: 'SKU-1001',
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    price: 199.99,
    stock: 48,
    tags: ['audio', 'wireless', 'bluetooth'],
    rating: 4.8,
    description: 'Immersive sound with active noise cancellation for travel.'
  },
  {
    sku: 'SKU-1002',
    name: 'Ergonomic Office Chair',
    category: 'Furniture',
    price: 249.50,
    stock: 20,
    tags: ['office', 'comfort', 'ergonomic'],
    rating: 4.6,
    description: 'Comfortable support for long work sessions.'
  },
  {
    sku: 'SKU-1003',
    name: 'Smart Fitness Watch',
    category: 'Wearables',
    price: 129.99,
    stock: 37,
    tags: ['fitness', 'health', 'wearable'],
    rating: 4.7,
    description: 'Tracks heart rate, sleep, and workout summaries.'
  }
]);

print('Seeded product catalog');

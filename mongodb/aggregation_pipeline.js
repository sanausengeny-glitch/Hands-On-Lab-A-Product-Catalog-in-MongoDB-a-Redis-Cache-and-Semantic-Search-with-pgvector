use ecommerce;

const pipeline = [
  {
    $group: {
      _id: '$category',
      averagePrice: { $avg: '$price' },
      productCount: { $sum: 1 }
    }
  },
  {
    $sort: { averagePrice: -1 }
  }
];

printjson(db.products.aggregate(pipeline).toArray());

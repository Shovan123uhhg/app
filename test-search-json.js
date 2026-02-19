const mongoose = require('mongoose');
require('dotenv').config();

// Define Product schema (simplified)
const ProductSchema = new mongoose.Schema({
  name: String,
  brand: String,
  description: String,
  category: String,
  subcategory: String,
  sellerUid: String,
  seller: {
    name: String,
    phone: String
  },
  variants: [{
    color: String,
    images: [String],
    sizes: [{
      size: String,
      sku: String,
      originalPrice: Number,
      sellingPrice: Number,
      quantity: Number,
      condition: String
    }]
  }],
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
});

const ProductModel = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function testSearch() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI!, {
      dbName: process.env.MONGODB_DB_NAME!
    });
    console.log('Connected successfully');

    const query = 'SHOVAN';
    console.log(`Searching for products with query: ${query}`);
    
    const products = await ProductModel.find({
      $text: { $search: query }
    }).exec();

    console.log(`Found ${products.length} products`);

    if (products.length > 0) {
      console.log('First product:', products[0]);
      
      // Test JSON stringification
      try {
        const json = JSON.stringify(products);
        console.log(`JSON string length: ${json.length}`);
      } catch (stringifyError) {
        console.error('JSON.stringify error:', stringifyError);
        
        if (stringifyError.message.includes('circular')) {
          console.log('Circular reference detected');
        }
      }
    }

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error);
  }
}

testSearch();

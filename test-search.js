#!/usr/bin/env node
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');
const ProductModel = require('./src/lib/mongodb/models/Product').default;
const { connectToDatabase } = require('./src/lib/mongodb/connection');
const { searchProducts } = require('./src/lib/mongodb/services/productService');

async function testSearch() {
  console.log('=== Test Search Function ===');
  
  try {
    console.log('1. Connecting to database...');
    await connectToDatabase();
    console.log('✅ Database connection successful');
    
    console.log('\n2. Testing searchProducts function...');
    const query = 'shirt';
    const products = await searchProducts(query);
    console.log(`✅ Found ${products.length} products`);
    
    if (products.length > 0) {
      console.log('\n3. First product details:');
      const firstProduct = products[0];
      console.log('Name:', firstProduct.name);
      console.log('Brand:', firstProduct.brand);
      console.log('Category:', firstProduct.category);
      console.log('ID:', firstProduct._id);
      console.log('ID type:', typeof firstProduct._id);
      
      console.log('\n4. Testing JSON serialization...');
      const productJson = JSON.stringify(firstProduct);
      console.log('✅ Product serialized successfully');
      console.log('Serialized length:', productJson.length);
    } else {
      console.log('\n⚠️  No products found for query "shirt"');
      console.log('Checking all products...');
      const allProducts = await ProductModel.find({}).exec();
      console.log('All products:', allProducts.map(p => ({ name: p.name, brand: p.brand, category: p.category })));
    }
    
    console.log('\n=== Test Completed ===');
    
  } catch (error) {
    console.error('\n❌ Error:', error);
    console.error('Error stack:', error.stack);
    
    if (error.message.includes('MongoDB')) {
      console.error('\n💡 Possible issue: MongoDB connection problem');
    } else if (error.message.includes('text index')) {
      console.error('\n💡 Possible issue: Text index not created');
    }
  } finally {
    await mongoose.connection.close();
  }
}

testSearch();
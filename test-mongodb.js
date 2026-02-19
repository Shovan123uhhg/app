const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

console.log('=== MongoDB Connection Test ===');
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Defined' : 'Not defined');
console.log('MONGODB_DB_NAME:', process.env.MONGODB_DB_NAME ? 'Defined' : 'Not defined');

async function testConnection() {
  try {
    console.log('\n1. Attempting to connect to MongoDB...');
    const connection = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.MONGODB_DB_NAME,
    });
    console.log('✅ Connection successful');
    
    console.log('\n2. Checking connection state:', connection.connection.readyState);
    
    console.log('\n3. Testing database operations...');
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log('✅ Found collections:', collections.map(c => c.name));
    
    const productsCollection = collections.find(c => c.name === 'products');
    if (productsCollection) {
      console.log('\n4. Counting products...');
      const productCount = await db.collection('products').countDocuments();
      console.log('✅ Products in collection:', productCount);
      
      if (productCount > 0) {
        console.log('\n5. Getting first product...');
        const firstProduct = await db.collection('products').findOne();
        console.log('✅ First product:', JSON.stringify(firstProduct, null, 2));
      }
    }
    
    console.log('\n✅ Test completed successfully');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    if (error.message.includes('ECONNREFUSED')) {
      console.error('💡 MongoDB server is not reachable');
    } else if (error.message.includes('Authentication failed')) {
      console.error('💡 Authentication failed');
    }
    console.error('Error stack:', error.stack);
  } finally {
    await mongoose.connection.close();
    console.log('\nConnection closed');
  }
}

testConnection();
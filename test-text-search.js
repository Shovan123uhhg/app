const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

console.log('=== MongoDB Text Search Test ===');

async function testTextSearch() {
  try {
    console.log('\n1. Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.MONGODB_DB_NAME,
    });
    console.log('✅ Connected');
    
    const db = mongoose.connection.db;
    const productsCollection = db.collection('products');
    
    console.log('\n2. Checking indexes on products collection...');
    const indexes = await productsCollection.indexes();
    console.log('Indexes:', JSON.stringify(indexes, null, 2));
    
    const hasTextIndex = indexes.some(idx => idx.key && idx.key._fts === 'text');
    console.log('Has text index:', hasTextIndex);
    
    if (!hasTextIndex) {
      console.log('\n⚠️  No text index found! Creating one...');
      await productsCollection.createIndex(
        { name: 'text', brand: 'text', description: 'text', category: 'text', subcategory: 'text' },
        { name: 'text_search_index' }
      );
      console.log('✅ Text index created');
    }
    
    console.log('\n3. Testing text search for "shirt"...');
    const searchResults = await productsCollection.find({
      $text: { $search: 'shirt' }
    }).toArray();
    console.log('Search results for "shirt":', searchResults.length);
    
    if (searchResults.length === 0) {
      console.log('\n4. No results for "shirt". Listing all products...');
      const allProducts = await productsCollection.find({}).toArray();
      console.log('All products:', allProducts.map(p => ({
        name: p.name,
        brand: p.brand,
        category: p.category
      })));
      
      console.log('\n5. Testing search for first product name...');
      if (allProducts.length > 0) {
        const firstProductName = allProducts[0].name;
        console.log('Searching for:', firstProductName);
        const nameSearchResults = await productsCollection.find({
          $text: { $search: firstProductName }
        }).toArray();
        console.log('Results:', nameSearchResults.length);
      }
    } else {
      console.log('First result:', JSON.stringify(searchResults[0], null, 2));
    }
    
    console.log('\n=== Test Completed ===');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.connection.close();
    console.log('\nConnection closed');
  }
}

testTextSearch();
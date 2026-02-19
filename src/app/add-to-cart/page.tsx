'use client';

import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';

export default function AddToCartPage() {
  const { addToCart, cartItems } = useCart();
  const router = useRouter();

  const testItem = {
    productId: '699098843cbafbf76652fcff',
    name: 'iPhone 15 Pro',
    price: 999,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
    color: 'Space Black',
    size: '128GB',
    sku: 'IP15P-SB-128',
    sellerUid: '1'
  };

  const handleAddTestItem = () => {
    addToCart(testItem);
    console.log('Added test item to cart:', testItem);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Add to Cart Test</h1>
        <p className="text-lg text-gray-600 mb-8">
          Test adding an item to the cart and check if the proceed button appears.
        </p>
        
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Test Item: {testItem.name}
          </h2>
          
          <div className="mb-6">
            <img 
              src={testItem.image} 
              alt={testItem.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <p className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              ${testItem.price}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Color: {testItem.color} | Size: {testItem.size}
            </p>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
              onClick={handleAddTestItem}
            >
              Add Test Item to Cart
            </button>
            
            <button
              className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              onClick={() => router.push('/cart')}
            >
              Go to Cart ({cartItems.length})
            </button>
          </div>
          
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Cart Items in Context:
            </h3>
            <pre className="text-xs text-gray-600 dark:text-gray-300">
              {JSON.stringify(cartItems, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </main>
  );
}

'use client';

import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';
import { formatINRIntl } from '@/lib/utils/currency';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  
  console.log('Cart Page - Cart Items:', cartItems);
  console.log('Cart Page - Cart Items Length:', cartItems.length);

  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="text-gray-500 text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Your Cart is Empty</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Looks like you haven't added any products to your cart yet.
          </p>
          <button
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            onClick={() => router.push('/')}
          >
            Start Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Shopping Cart</h1>
        <p className="text-gray-600 dark:text-gray-300">
          You have {cartItems.reduce((total, item) => total + item.quantity, 0)} items in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            {cartItems.map((item) => (
              <div key={`${item.productId}-${item.color}-${item.size}`} className="border-b border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center gap-6">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {item.name}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold">
                      {formatINRIntl(item.price)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Color: {item.color} | Size: {item.size}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                      <button
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1, item.color, item.size)}
                      >
                        -
                      </button>
                      <span className="px-4 py-1 text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1, item.color, item.size)}
                      >
                        +
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      className="px-3 py-1 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                      onClick={() => removeFromCart(item.productId, item.color, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <button
              className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Cart Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-300">
                <span>Subtotal</span>
                <span>{formatINRIntl(getTotalPrice())}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-300">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-300">
                <span>Tax</span>
                <span>{formatINRIntl(getTotalPrice() * 0.08)}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
              <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                <span>Total</span>
                <span>{formatINRIntl(getTotalPrice() * 1.08)}</span>
              </div>
            </div>

            <div className="mb-4 p-4 bg-yellow-100 text-yellow-800 rounded-lg">
              Debug Info: Button should be below this
            </div>
            
            <button
              className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-lg font-bold shadow-lg"
              onClick={() => router.push('/order')}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

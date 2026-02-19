'use client';

import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function OrderPage() {
  const { cartItems } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (cartItems.length > 0) {
      router.push('/order/address');
    }
  }, [router, cartItems.length]);

  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="text-gray-500 text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Your Cart is Empty</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            You need to add items to your cart before you can checkout.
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

  return null;
}

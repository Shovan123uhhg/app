'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { formatINRIntl } from '@/lib/utils/currency';

interface Order {
  _id: string;
  orderNumber: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    color: string;
    size: string;
    sku: string;
    sellerUid: string;
  }>;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
    landmark?: string;
  };
  totalAmount: number;
  paymentMethod: string;
  orderStatus: string;
  createdAt: string;
}

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCart();
  const orderId = searchParams.get('orderId');

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      router.push('/');
      return;
    }

    const fetchOrder = async () => {
      try {
        // Fetch order from API
        const response = await fetch(`/api/orders?id=${orderId}`);
        const data = await response.json();

        if (data.success) {
          setOrder(data.order);
          // Clear cart after successful order
          clearCart();
        } else {
          throw new Error(data.error || 'Failed to load order details');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, router, clearCart]);

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="text-gray-500 text-6xl mb-4">⏳</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Processing Your Order...
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Please wait while we confirm your order.
          </p>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Error Loading Order
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            {error || 'Order not found'}
          </p>
          <button
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            onClick={() => router.push('/')}
          >
            Go to Home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="text-green-500 text-8xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Your order has been confirmed. We'll send you an email with order details.
        </p>
        <div className="mt-4">
          <span className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-900 dark:text-white">
            Order ID: {order.orderNumber}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Order Details
          </h2>

          {order.items.map((item) => (
            <div key={`${item.productId}-${item.color}-${item.size}`} className="border-b border-gray-200 dark:border-gray-700 p-4 mb-4">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {item.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold">
                    {formatINRIntl(item.price)} x {item.quantity}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Color: {item.color} | Size: {item.size}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatINRIntl(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
              <span>Total</span>
              <span>{formatINRIntl(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Shipping Address
          </h2>

          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <p className="font-semibold">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            {order.shippingAddress.landmark && (
              <p>Landmark: {order.shippingAddress.landmark}</p>
            )}
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
            </p>
            <p>Phone: {order.shippingAddress.phone}</p>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Payment Method
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {order.paymentMethod}
            </p>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Order Status
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center gap-4">
        <button
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
          onClick={() => router.push('/orders')}
        >
          View Orders
        </button>
        <button
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          onClick={() => router.push('/')}
        >
          Continue Shopping
        </button>
      </div>
    </main>
  );
}

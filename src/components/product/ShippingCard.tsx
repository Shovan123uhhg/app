'use client';

import { formatINRIntl } from '@/lib/utils/currency';

interface ShippingCardProps {
  price: number;
  quantity: number;
}

export default function ShippingCard({ 
  price, 
  quantity 
}: ShippingCardProps) {
  const totalAmount = price * quantity;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800 p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Shipping & Delivery
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Shipping Method</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">Standard Delivery</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Estimated Delivery</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">3-5 Business Days</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Shipping Cost</span>
          <span className="text-sm font-semibold text-green-600 dark:text-green-400">Free</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Total Amount</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {formatINRIntl(totalAmount)}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
        Cash on Delivery available for all orders
      </p>
    </div>
  );
}

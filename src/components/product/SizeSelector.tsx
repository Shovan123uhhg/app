'use client';

import { useState } from 'react';
import { Size } from '@/lib/mongodb/models/Product';

interface SizeSelectorProps {
  sizes: Size[];
  selectedSize: string;
  onSizeChange: (size: string) => void;
}

export default function SizeSelector({ sizes, selectedSize, onSizeChange }: SizeSelectorProps) {
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Sort sizes in a logical order
  const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', '4XL', '5XL'];
  const sortedSizes = [...sizes].sort((a, b) => {
    const indexA = sizeOrder.indexOf(a.size.toUpperCase());
    const indexB = sizeOrder.indexOf(b.size.toUpperCase());
    
    // If both sizes are in the order array, sort by that order
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }
    // If only one is in the order array, prioritize it
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    // Otherwise, sort alphabetically
    return a.size.localeCompare(b.size);
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Size
        </h3>
        <button
          onClick={() => setShowSizeGuide(!showSizeGuide)}
          className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline underline-offset-2"
        >
          Size Guide
        </button>
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowSizeGuide(false)}>
          <div 
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white">Size Guide</h4>
              <button
                onClick={() => setShowSizeGuide(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2 px-3 text-left font-semibold text-gray-900 dark:text-white">Size</th>
                    <th className="py-2 px-3 text-left font-semibold text-gray-900 dark:text-white">Chest (in)</th>
                    <th className="py-2 px-3 text-left font-semibold text-gray-900 dark:text-white">Length (in)</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 dark:text-gray-300">
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3">XS</td>
                    <td className="py-2 px-3">34-36</td>
                    <td className="py-2 px-3">26</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3">S</td>
                    <td className="py-2 px-3">36-38</td>
                    <td className="py-2 px-3">27</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3">M</td>
                    <td className="py-2 px-3">38-40</td>
                    <td className="py-2 px-3">28</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3">L</td>
                    <td className="py-2 px-3">40-42</td>
                    <td className="py-2 px-3">29</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3">XL</td>
                    <td className="py-2 px-3">42-44</td>
                    <td className="py-2 px-3">30</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3">XXL</td>
                    <td className="py-2 px-3">44-46</td>
                    <td className="py-2 px-3">31</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              * Measurements may vary slightly. For the best fit, we recommend sizing up if you're between sizes.
            </p>
          </div>
        </div>
      )}

      {/* Size Options */}
      <div className="flex flex-wrap gap-3">
        {sortedSizes.map((size) => {
          const isSelected = selectedSize === size.size;
          const isAvailable = size.quantity > 0;
          const isLowStock = size.quantity > 0 && size.quantity <= 3;

          return (
            <button
              key={size.size}
              onClick={() => isAvailable && onSizeChange(size.size)}
              disabled={!isAvailable}
              className={`
                relative min-w-[60px] px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium
                ${isSelected 
                  ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400' 
                  : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'}
                ${!isAvailable 
                  ? 'opacity-50 cursor-not-allowed bg-gray-50 dark:bg-gray-800' 
                  : 'cursor-pointer hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}
                ${isAvailable && !isSelected ? 'hover:shadow-md' : ''}
              `}
            >
              <span className="block text-center">{size.size}</span>
              
              {/* Stock Indicator */}
              {!isAvailable && (
                <span className="absolute -top-1 -right-1 bg-error text-white text-[10px] px-1.5 py-0.5 rounded-full">
                  Out
                </span>
              )}
              {isLowStock && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full">
                  {size.quantity}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Size Info */}
      {selectedSize && (
        <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Selected:</span>
            <span className="font-semibold text-gray-900 dark:text-white">{selectedSize}</span>
          </div>
          {sizes.find(s => s.size === selectedSize) && (
            <>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-gray-600 dark:text-gray-400">Price:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ${sizes.find(s => s.size === selectedSize)?.sellingPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-gray-600 dark:text-gray-400">Availability:</span>
                <span className={`font-semibold ${sizes.find(s => s.size === selectedSize)?.quantity! > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {sizes.find(s => s.size === selectedSize)?.quantity! > 0 
                    ? `${sizes.find(s => s.size === selectedSize)?.quantity} in stock` 
                    : 'Out of stock'}
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

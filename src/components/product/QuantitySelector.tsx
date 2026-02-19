'use client';

import { useState } from 'react';

interface QuantitySelectorProps {
  quantity: number;
  maxQuantity: number;
  onQuantityChange: (quantity: number) => void;
}

export default function QuantitySelector({ quantity, maxQuantity, onQuantityChange }: QuantitySelectorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(quantity.toString());

  const handleDecrement = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      onQuantityChange(quantity + 1);
    }
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  const handleInputBlur = () => {
    setIsEditing(false);
    const newQuantity = parseInt(inputValue, 10);
    if (!isNaN(newQuantity) && newQuantity >= 1 && newQuantity <= maxQuantity) {
      onQuantityChange(newQuantity);
    } else {
      setInputValue(quantity.toString());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleInputBlur();
    }
  };

  // Progress bar for stock
  const stockPercentage = maxQuantity > 0 ? (quantity / maxQuantity) * 100 : 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Quantity
        </h3>
        {maxQuantity > 0 && (
          <span className={`text-sm font-medium ${maxQuantity <= 5 ? 'text-orange-500' : 'text-gray-500 dark:text-gray-400'}`}>
            {maxQuantity <= 5 ? `Only ${maxQuantity} left!` : `${maxQuantity} available`}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Quantity Controls */}
        <div className="flex items-center bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm">
          {/* Decrement Button */}
          <button
            onClick={handleDecrement}
            disabled={quantity <= 1}
            className={`
              w-12 h-12 flex items-center justify-center text-xl font-bold transition-colors
              ${quantity <= 1 
                ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'}
            `}
            aria-label="Decrease quantity"
          >
            −
          </button>

          {/* Quantity Display/Input */}
          {isEditing ? (
            <input
              type="number"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onBlur={handleInputBlur}
              onKeyDown={handleKeyDown}
              min={1}
              max={maxQuantity}
              className="w-16 h-12 text-center text-lg font-semibold text-gray-900 dark:text-white bg-transparent border-0 focus:outline-none focus:ring-2 focus:ring-orange-500"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="w-16 h-12 text-center text-lg font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              aria-label="Click to edit quantity"
            >
              {quantity}
            </button>
          )}

          {/* Increment Button */}
          <button
            onClick={handleIncrement}
            disabled={quantity >= maxQuantity}
            className={`
              w-12 h-12 flex items-center justify-center text-xl font-bold transition-colors
              ${quantity >= maxQuantity 
                ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'}
            `}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Quick Quantity Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          {[2, 3, 5].map((num) => (
            <button
              key={num}
              onClick={() => num <= maxQuantity && onQuantityChange(num)}
              disabled={num > maxQuantity}
              className={`
                px-3 py-2 text-sm font-medium rounded-lg border transition-all
                ${quantity === num 
                  ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400' 
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}
                ${num > maxQuantity 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:border-gray-300 dark:hover:border-gray-600'}
              `}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Stock Progress Bar */}
      {maxQuantity > 0 && maxQuantity <= 10 && (
        <div className="space-y-1">
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 rounded-full ${
                maxQuantity <= 3 ? 'bg-error' : maxQuantity <= 5 ? 'bg-primary' : 'bg-success'
              }`}
              style={{ width: `${stockPercentage}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {maxQuantity <= 3 ? '🔥 Selling fast!' : maxQuantity <= 5 ? '⚡ Limited stock' : '✓ In stock'}
          </p>
        </div>
      )}
    </div>
  );
}

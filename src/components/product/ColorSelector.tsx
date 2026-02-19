'use client';

import { Variant } from '@/lib/mongodb/models/Product';
import { getHexColor, getContrastColor } from '@/lib/utils/colorMap';

interface ColorSelectorProps {
  variants: Variant[];
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export default function ColorSelector({ variants, selectedColor, onColorChange }: ColorSelectorProps) {
  // Get unique colors with their availability status
  const colorOptions = variants.map(variant => {
    const isAvailable = variant.sizes.some(size => size.quantity > 0);
    const hexColor = getHexColor(variant.color);
    return {
      color: variant.color,
      hexColor,
      isAvailable,
      totalStock: variant.sizes.reduce((sum, size) => sum + size.quantity, 0),
    };
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Color
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {selectedColor}
        </span>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {colorOptions.map((option) => {
          const isSelected = selectedColor === option.color;
          const contrastColor = getContrastColor(option.hexColor);
          
          return (
            <button
              key={option.color}
              onClick={() => onColorChange(option.color)}
              disabled={!option.isAvailable}
              className={`
                relative group flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all duration-200
                ${isSelected 
                  ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}
                ${!option.isAvailable ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}
              `}
              title={`${option.color}${!option.isAvailable ? ' (Out of Stock)' : ''}`}
            >
              {/* Color Swatch */}
              <span
                className={`
                  w-6 h-6 rounded-full border border-gray-300 dark:border-gray-600 flex-shrink-0
                  ${isSelected ? 'ring-2 ring-orange-300 dark:ring-orange-700 ring-offset-1' : ''}
                `}
                style={{ backgroundColor: option.hexColor }}
              >
                {/* Checkmark for selected */}
                {isSelected && (
                  <span 
                    className="flex items-center justify-center w-full h-full"
                    style={{ color: contrastColor === 'white' ? '#fff' : '#000' }}
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </span>
              
              {/* Color Name */}
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {option.color}
              </span>
              
              {/* Out of Stock Indicator */}
              {!option.isAvailable && (
                <span className="text-xs text-red-500 font-medium">
                  Out of Stock
                </span>
              )}
              
              {/* Low Stock Indicator */}
              {option.isAvailable && option.totalStock <= 5 && option.totalStock > 0 && (
                <span className="text-xs text-orange-500 font-medium">
                  Only {option.totalStock} left
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

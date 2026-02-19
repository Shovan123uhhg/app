'use client';

import { Image } from '@imagekit/next';
import { Product } from '@/lib/mongodb/models/Product';
import Link from 'next/link';
import { formatINRIntl } from '@/lib/utils/currency';
import { Heart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ 
  product, 
  className = ""
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  // Get first variant and first image with safeguards
  const firstVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;
  const firstImage = firstVariant && firstVariant.images && firstVariant.images.length > 0 ? firstVariant.images[0] : null;
  const firstSize = firstVariant && firstVariant.sizes && firstVariant.sizes.length > 0 ? firstVariant.sizes[0] : null;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  // Calculate discount percentage
  const discountPercentage = firstSize && firstSize.originalPrice > firstSize.sellingPrice
    ? Math.round(((firstSize.originalPrice - firstSize.sellingPrice) / firstSize.originalPrice) * 100)
    : 0;

  // Default full-sized card
  return (
    <div className={`group animate-fadeInUp ${className}`}>
      <Link href={`/product/${product._id}`} className="block">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-xl border border-gray-100 dark:border-gray-700 hover:border-primary/20 transition-all duration-300 cursor-pointer">
        
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-700">
            {firstImage ? (
              <Image
                src={firstImage}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                <span className="text-sm">No image</span>
              </div>
            )}
            
            {/* Discount Badge */}
            {discountPercentage > 0 && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
                {discountPercentage}% OFF
              </div>
            )}
            
            {/* Wishlist Button */}
            <button
              onClick={handleWishlistClick}
              className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                isWishlisted 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 hover:bg-white hover:text-red-500 dark:hover:text-red-400 hover:scale-110'
              }`}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart 
                className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} 
                fill={isWishlisted ? 'currentColor' : 'none'}
              />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-2.5 sm:p-3">
            {/* Brand Row */}
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium truncate">
                {product.brand}
              </span>
            </div>
            
            {/* Product Name */}
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-1 line-clamp-2 group-hover:text-primary dark:group-hover:text-primary transition-colors min-h-[2rem]">
              {product.name}
            </h3>
            
            {/* Price Row */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-bold text-gray-900 dark:text-white">
                {firstSize ? formatINRIntl(firstSize.sellingPrice) : 'N/A'}
              </span>
              {firstSize && firstSize.originalPrice > firstSize.sellingPrice && (
                <span className="text-xs text-gray-500 dark:text-gray-400 line-through">
                  {formatINRIntl(firstSize.originalPrice)}
                </span>
              )}
            </div>
            
            {/* Category Path */}
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-2 truncate">
              <span className="truncate">{product.category}</span>
              <span className="flex-shrink-0">·</span>
              <span className="truncate">{product.subcategory}</span>
            </div>
            
            {/* Seller Info */}
            <div className="flex items-center gap-1.5 pt-2 border-t border-gray-100 dark:border-gray-700">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-semibold text-primary">
                {product.seller?.name?.charAt(0) || 'S'}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {product.seller?.name || 'Unknown Seller'}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

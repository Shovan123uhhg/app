'use client';

import { useState } from 'react';
import { formatINRIntl } from '@/lib/utils/currency';

interface ProductActionsProps {
  onBuyNow: () => void;
  onAddToCart: () => void;
  onAddToWishlist: () => void;
  onShare: () => void;
  isDisabled: boolean;
  price: number;
  quantity: number;
}

export default function ProductActions({
  onBuyNow,
  onAddToCart,
  onAddToWishlist,
  onShare,
  isDisabled,
  price,
  quantity,
}: ProductActionsProps) {
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShareTooltip, setShowShareTooltip] = useState(false);

  const totalAmount = price * quantity;

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      await onAddToCart();
    } finally {
      setTimeout(() => setIsAddingToCart(false), 500);
    }
  };

  const handleBuyNow = async () => {
    setIsBuyingNow(true);
    try {
      await onBuyNow();
    } finally {
      setIsBuyingNow(false);
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    onAddToWishlist();
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShowShareTooltip(true);
        setTimeout(() => setShowShareTooltip(false), 2000);
      }
    } catch {
      // User cancelled share or error occurred
    }
    onShare();
  };

  return (
    <div className="space-y-4">
      {/* Total Price Display */}
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
        <span className="text-sm text-gray-600 dark:text-gray-400">Total Amount</span>
        <span className="text-2xl font-bold text-gray-900 dark:text-white">
          {formatINRIntl(totalAmount)}
        </span>
      </div>

      {/* Primary Actions */}
      <div className="space-y-3">
        {/* Buy Now Button */}
        <button
          onClick={handleBuyNow}
          disabled={isDisabled || isBuyingNow}
          className={`
            relative w-full py-4 px-6 rounded-xl font-bold text-lg
            transition-all duration-300 overflow-hidden
            ${isDisabled 
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'}
          `}
        >
          <span className={`flex items-center justify-center gap-2 ${isBuyingNow ? 'opacity-0' : ''}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Buy Now
          </span>
          {isBuyingNow && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </button>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isDisabled || isAddingToCart}
          className={`
            relative w-full py-4 px-6 rounded-xl font-bold text-lg
            transition-all duration-300 overflow-hidden
            ${isDisabled 
              ? 'bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed' 
              : 'bg-white dark:bg-gray-800 border-2 border-red-500 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'}
          `}
        >
          <span className={`flex items-center justify-center gap-2 ${isAddingToCart ? 'opacity-0' : ''}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Add to Cart
          </span>
          {isAddingToCart && (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-6 h-6 text-red-500 animate-check" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>
      </div>

      {/* Secondary Actions */}
      <div className="flex items-center gap-3">
        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`
            flex-1 py-3 px-4 rounded-xl font-medium
            transition-all duration-200 flex items-center justify-center gap-2
            ${isWishlisted 
              ? 'bg-red-50 dark:bg-red-900/20 text-red-500 border border-red-200 dark:border-red-800' 
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}
          `}
        >
          <svg 
            className={`w-5 h-5 transition-transform duration-200 ${isWishlisted ? 'scale-110' : ''}`} 
            fill={isWishlisted ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="hidden sm:inline">{isWishlisted ? 'Wishlisted' : 'Wishlist'}</span>
        </button>

        {/* Share Button */}
        <div className="relative">
          <button
            onClick={handleShare}
            className="w-full py-3 px-4 rounded-xl font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span className="hidden sm:inline">Share</span>
          </button>
          
          {/* Share Tooltip */}
          {showShareTooltip && (
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap">
              Link copied!
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900" />
            </div>
          )}
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-col items-center text-center p-2">
          <svg className="w-6 h-6 text-green-500 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="text-xs text-gray-600 dark:text-gray-400">Secure</span>
        </div>
        <div className="flex flex-col items-center text-center p-2">
          <svg className="w-6 h-6 text-blue-500 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-xs text-gray-600 dark:text-gray-400">Easy Returns</span>
        </div>
        <div className="flex flex-col items-center text-center p-2">
          <svg className="w-6 h-6 text-orange-500 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs text-gray-600 dark:text-gray-400">Fast Delivery</span>
        </div>
      </div>
    </div>
  );
}

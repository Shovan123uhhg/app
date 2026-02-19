'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product, Variant, Size } from '@/lib/mongodb/models/Product';
import { useCart } from '@/contexts/CartContext';
import { formatINRIntl } from '@/lib/utils/currency';

// Import new components
import ImageGallery from '@/components/product/ImageGallery';
import ColorSelector from '@/components/product/ColorSelector';
import SizeSelector from '@/components/product/SizeSelector';
import QuantitySelector from '@/components/product/QuantitySelector';
import ProductActions from '@/components/product/ProductActions';
import ShippingCard from '@/components/product/ShippingCard';
import SellerCard from '@/components/product/SellerCard';
import Breadcrumb, { generateProductBreadcrumbs } from '@/components/product/Breadcrumb';
import ProductTabs from '@/components/product/ProductTabs';
import RelatedProducts from '@/components/product/RelatedProducts';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();
  const router = useRouter();
  
  // State for selected options
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [selectedSizeData, setSelectedSizeData] = useState<Size | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products?id=${id}`);
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Product not found');
          }
          throw new Error('Failed to fetch product');
        }
        const data = await response.json();
        setProduct(data.product);
        
        // Set default selections
        if (data.product.variants.length > 0) {
          setSelectedColor(data.product.variants[0].color);
          setSelectedVariant(data.product.variants[0]);
          if (data.product.variants[0].sizes.length > 0) {
            setSelectedSize(data.product.variants[0].sizes[0].size);
            setSelectedSizeData(data.product.variants[0].sizes[0]);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Update selected variant when color changes
  useEffect(() => {
    if (product && selectedColor) {
      const variant = product.variants.find(v => v.color === selectedColor);
      setSelectedVariant(variant || null);
      if (variant) {
        // Reset size selection when color changes
        if (variant.sizes.length > 0) {
          setSelectedSize(variant.sizes[0].size);
          setSelectedSizeData(variant.sizes[0]);
        } else {
          setSelectedSize('');
          setSelectedSizeData(null);
        }
      }
    }
  }, [selectedColor, product]);

  // Update selected size data when size changes
  useEffect(() => {
    if (selectedVariant && selectedSize) {
      const sizeData = selectedVariant.sizes.find(s => s.size === selectedSize);
      setSelectedSizeData(sizeData || null);
    }
  }, [selectedSize, selectedVariant]);

  // Reset quantity when size changes
  useEffect(() => {
    setQuantity(1);
  }, [selectedSize]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-black min-h-screen">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Loading Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Skeleton */}
            <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
            
            {/* Content Skeleton */}
            <div className="space-y-6">
              <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/4 animate-pulse" />
              <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-1/3 animate-pulse" />
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3 animate-pulse" />
              </div>
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse" />
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse" />
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse" />
              </div>
              <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
              <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-black min-h-screen">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Error</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-white dark:bg-black min-h-screen">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-gray-500 text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product Not Found</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">The product you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
            >
              Go Home
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Get current price based on selected variant and size
  const currentPrice = selectedSizeData?.sellingPrice || product.variants.reduce((minPrice, variant) => {
    const variantMinPrice = variant.sizes.reduce((variantMin, size) => {
      return Math.min(variantMin, size.sellingPrice);
    }, Infinity);
    return Math.min(minPrice, variantMinPrice);
  }, Infinity);

  // Ensure price is valid
  const displayPrice = isFinite(currentPrice) ? currentPrice : 0;

  // Handle quantity change
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0 && (!selectedSizeData || newQuantity <= selectedSizeData.quantity)) {
      setQuantity(newQuantity);
    }
  };

  // Handle add to cart
  const handleAddToCart = () => {
    if (selectedSizeData) {
      const currentImage = selectedVariant?.images[0] || product.variants[0]?.images[0] || '/placeholder.jpg';
      const cartItem = {
        productId: id,
        name: product.name,
        price: selectedSizeData.sellingPrice,
        quantity: quantity,
        image: currentImage,
        color: selectedColor,
        size: selectedSize,
        sku: selectedSizeData.sku,
        sellerUid: product.sellerUid
      };
      addToCart(cartItem);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }
  };

  // Handle buy now
  const handleBuyNow = () => {
    if (selectedSizeData) {
      const currentImage = selectedVariant?.images[0] || product.variants[0]?.images[0] || '/placeholder.jpg';
      const cartItem = {
        productId: id,
        name: product.name,
        price: selectedSizeData.sellingPrice,
        quantity: quantity,
        image: currentImage,
        color: selectedColor,
        size: selectedSize,
        sku: selectedSizeData.sku,
        sellerUid: product.sellerUid
      };
      addToCart(cartItem);
      router.push('/order/address'); // Navigate directly to checkout
    }
  };

  // Handle wishlist (placeholder)
  const handleWishlist = () => {
    console.log('Add to wishlist:', product);
  };

  // Handle share (placeholder)
  const handleShare = () => {
    console.log('Share product:', product);
  };

  // Generate breadcrumbs
  const breadcrumbItems = generateProductBreadcrumbs(product);

  return (
    <div className="bg-white dark:bg-black min-h-screen">
      {/* Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">Added to cart!</span>
          </div>
        </div>
      )}
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Image Gallery */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <ImageGallery
              variants={product.variants}
              selectedColor={selectedColor}
              productName={product.name}
            />
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Brand Name */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {product.brand}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                Official Store
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
              {product.name}
            </h1>

            {/* Rating Summary (Placeholder) */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

            </div>

             {/* Price Section */}
             <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
               <div className="flex items-baseline gap-3">
                 <span className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                   {formatINRIntl(displayPrice)}
                 </span>
                 {selectedSizeData && selectedSizeData.originalPrice > selectedSizeData.sellingPrice && (
                   <>
                     <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                       {formatINRIntl(selectedSizeData.originalPrice)}
                     </span>
                      <span className="px-2 py-1 bg-error text-white text-sm font-semibold rounded-lg">
                       -{Math.round(((selectedSizeData.originalPrice - selectedSizeData.sellingPrice) / selectedSizeData.originalPrice) * 100)}%
                     </span>
                   </>
                 )}
               </div>
               {selectedSizeData && selectedSizeData.originalPrice > selectedSizeData.sellingPrice && (
                 <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                   You save {formatINRIntl(selectedSizeData.originalPrice - selectedSizeData.sellingPrice)}!
                 </p>
               )}
             </div>

            {/* Divider */}
            <hr className="border-gray-200 dark:border-gray-700" />

            {/* Color Selector */}
            <ColorSelector
              variants={product.variants}
              selectedColor={selectedColor}
              onColorChange={setSelectedColor}
            />

            {/* Size Selector */}
            {selectedVariant && selectedVariant.sizes.length > 0 && (
              <SizeSelector
                sizes={selectedVariant.sizes}
                selectedSize={selectedSize}
                onSizeChange={setSelectedSize}
              />
            )}

            {/* Quantity Selector */}
            {selectedSizeData && selectedSizeData.quantity > 0 && (
              <QuantitySelector
                quantity={quantity}
                maxQuantity={selectedSizeData.quantity}
                onQuantityChange={handleQuantityChange}
              />
            )}

             {/* Action Buttons */}
             <ProductActions
               onBuyNow={handleBuyNow}
               onAddToCart={handleAddToCart}
               onAddToWishlist={handleWishlist}
               onShare={handleShare}
               isDisabled={!selectedSizeData || selectedSizeData.quantity === 0}
               price={displayPrice}
               quantity={quantity}
             />

              {/* Shipping Card */}
              <ShippingCard
                price={displayPrice}
                quantity={quantity}
              />

             {/* Divider */}
             <hr className="border-gray-200 dark:border-gray-700" />

             {/* Seller Card */}
             <SellerCard seller={product.seller} />
          </div>
        </div>

        {/* Product Tabs - Full Width */}
        <div className="mt-12">
          <ProductTabs
            description={product.description}
            specifications={product.specifications}
            brand={product.brand}
            category={product.category}
            subcategory={product.subcategory}
          />
        </div>

        {/* Related Products - Full Width */}
        <RelatedProducts
          productId={id}
          category={product.category}
          subcategory={product.subcategory}
        />
      </main>

      {/* Mobile Sticky Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 z-40">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              ${(displayPrice * quantity).toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!selectedSizeData || selectedSizeData.quantity === 0}
            className={`
              flex-1 py-3 px-6 rounded-xl font-bold text-white
              transition-all duration-200
              ${!selectedSizeData || selectedSizeData.quantity === 0
                ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'}
            `}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

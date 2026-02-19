'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/mongodb/models/Product';
import ProductCard from '@/components/products/ProductCard';

interface RelatedProductsProps {
  productId: string;
  category: string;
  subcategory: string;
}

/**
 * RelatedProducts Component
 * 
 * Displays a grid of related products from the same subcategory.
 * Mobile-friendly with 2-column grid on mobile, 4-column on desktop.
 * 
 * Features:
 * - Loading skeleton while fetching
 * - "See more" link to subcategory page
 * - Empty state handling
 * - Responsive grid layout
 */
export default function RelatedProducts({
  productId,
  category,
  subcategory
}: RelatedProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const params = new URLSearchParams({
          subcategory,
          excludeId: productId,
          limit: '8'
        });
        
        const response = await fetch(`/api/products/related?${params}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch related products');
        }
        
        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (productId && subcategory) {
      fetchRelatedProducts();
    }
  }, [productId, subcategory]);

  // Don't render if no products and not loading
  if (!loading && products.length === 0) {
    return null;
  }

  // Generate subcategory URL
  const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
  const subcategorySlug = subcategory.toLowerCase().replace(/\s+/g, '-');
  const subcategoryUrl = `/categories/${categorySlug}/${subcategorySlug}`;

  return (
    <section className="mt-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
          Related Products
        </h2>
        {products.length > 0 && (
          <Link
            href={subcategoryUrl}
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
          >
            See more
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && <RelatedProductsSkeleton />}

      {/* Error State */}
      {error && !loading && (
        <div className="text-center py-8 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
          <p className="text-gray-500 dark:text-gray-400">{error}</p>
          <button
            onClick={() => {
              setLoading(true);
              setError(null);
            }}
            className="mt-2 text-sm text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id.toString()}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * Loading skeleton for the related products section
 */
function RelatedProductsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm">
            {/* Image skeleton */}
            <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
            {/* Content skeleton */}
            <div className="p-2.5 sm:p-3 space-y-2">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

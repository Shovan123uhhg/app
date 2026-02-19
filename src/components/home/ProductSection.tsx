'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import ProductGrid from '@/components/products/ProductGrid';
import { Product } from '@/lib/mongodb/models/Product';

interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
  /**
   * Maximum number of products to show
   * Default: 8 (2 rows on desktop)
   */
  maxProducts?: number;
  /**
   * Grid column configuration
   */
  columns?: {
    mobile?: 1 | 2 | 3;
    tablet?: 2 | 3 | 4;
    desktop?: 2 | 3 | 4;
  };
}

/**
 * Product Section Component
 * - Reusable section for displaying product grids
 * - Title + View All button header
 * - Responsive product grid
 * - Loading and empty states
 */
export default function ProductSection({
  title,
  products,
  viewAllLink,
  loading = false,
  emptyMessage = 'No products available',
  className = '',
  maxProducts = 8,
  columns
}: ProductSectionProps) {
  // Limit products to maxProducts
  const displayProducts = products.slice(0, maxProducts);

  return (
    <section className={`py-8 md:py-10 lg:py-14 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6 lg:mb-8">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground dark:text-foreground-dark">
            {title}
          </h2>
          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="text-primary text-sm font-medium hover:underline flex items-center gap-1 transition-colors"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Product Grid */}
        <ProductGrid 
          products={displayProducts} 
          loading={loading}
          columns={columns}
        />

        {/* Empty State */}
        {!loading && displayProducts.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Compact Product Section
 * - Smaller heading
 * - Fewer products (4)
 * - For sidebar or smaller spaces
 */
export function CompactProductSection({
  title,
  products,
  viewAllLink,
  loading = false,
  className = ''
}: Omit<ProductSectionProps, 'maxProducts'>) {
  const displayProducts = products.slice(0, 4);

  return (
    <section className={`py-6 ${className}`}>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-foreground dark:text-foreground-dark">
          {title}
        </h3>
        {viewAllLink && (
          <Link
            href={viewAllLink}
            className="text-primary text-xs font-medium hover:underline"
          >
            View All
          </Link>
        )}
      </div>

      {/* Product Grid - 2 columns */}
      <ProductGrid 
        products={displayProducts} 
        loading={loading}
        columns={{ mobile: 2, tablet: 2, desktop: 2 }}
      />
    </section>
  );
}


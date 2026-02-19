import ProductCard from './ProductCard';
import { Product } from '@/lib/mongodb/models/Product';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  /**
   * Number of columns for different breakpoints
   * Default: mobile=2, tablet=2, desktop=4
   */
  columns?: {
    mobile?: 1 | 2 | 3;
    tablet?: 2 | 3 | 4;
    desktop?: 2 | 3 | 4;
  };
}

/**
 * Responsive product grid component
 * - Mobile: 2 columns
 * - Tablet: 2 columns
 * - Desktop: 4 columns
 */
export default function ProductGrid({ 
  products, 
  loading = false,
  columns = { mobile: 2, tablet: 2, desktop: 4 }
}: ProductGridProps) {
  if (loading) {
    return <ProductGridSkeleton columns={columns} />;
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 mb-4">No products found</div>
        <p className="text-sm text-gray-400 dark:text-gray-500">Try searching for something else</p>
      </div>
    );
  }

  // Build responsive grid classes based on column configuration
  const mobileCols = columns.mobile === 3 ? 'grid-cols-3' : columns.mobile === 1 ? 'grid-cols-1' : 'grid-cols-2';
  const tabletCols = columns.tablet === 4 ? 'md:grid-cols-4' : columns.tablet === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
  const desktopCols = columns.desktop === 2 ? 'lg:grid-cols-2' : columns.desktop === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';

  const gapClasses = 'gap-3 sm:gap-4 md:gap-6 lg:gap-8';

  return (
    <div className={`grid ${mobileCols} ${tabletCols} ${desktopCols} ${gapClasses}`}>
      {products.map((product) => (
        <ProductCard
          key={product._id.toString()}
          product={product}
          showAddToCart={true}
        />
      ))}
    </div>
  );
}

/**
 * Skeleton loader for the product grid
 */
function ProductGridSkeleton({ 
  columns = { mobile: 2, tablet: 2, desktop: 4 }
}: Pick<ProductGridProps, 'columns'>) {
  const mobileCols = columns.mobile === 3 ? 'grid-cols-3' : columns.mobile === 1 ? 'grid-cols-1' : 'grid-cols-2';
  const tabletCols = columns.tablet === 4 ? 'md:grid-cols-4' : columns.tablet === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
  const desktopCols = columns.desktop === 2 ? 'lg:grid-cols-2' : columns.desktop === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';
  
  const skeletonCount = columns.desktop === 4 ? 8 : columns.desktop === 3 ? 6 : 4;

  const gapClasses = 'gap-3 sm:gap-4 md:gap-6 lg:gap-8';

  return (
    <div className={`grid ${mobileCols} ${tabletCols} ${desktopCols} ${gapClasses}`}>
      {Array.from({ length: skeletonCount }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm">
            {/* Image skeleton */}
            <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
            {/* Content skeleton */}
            <div className="p-2 sm:p-3 space-y-1.5">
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

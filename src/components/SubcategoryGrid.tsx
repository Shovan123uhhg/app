"use client";

import { useState, useEffect } from 'react';
import SubcategoryCard from './SubcategoryCard';

interface Subcategory {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  productCount: number;
  image: string;
  icon?: string;
  description?: string;
}

interface SubcategoryGridProps {
  category?: string;
  columns?: 2 | 3 | 4;
  limit?: number;
  showProductCount?: boolean;
  subcategories?: Subcategory[]; // Allow passing data directly
}

export default function SubcategoryGrid({
  category,
  columns = 3,
  limit,
  showProductCount = true,
  subcategories: propSubcategories,
}: SubcategoryGridProps) {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If subcategories are passed as props, use them directly
    if (propSubcategories) {
      let subs = [...propSubcategories];
      if (limit) {
        subs = subs.slice(0, limit);
      }
      setSubcategories(subs);
      setLoading(false);
      return;
    }

    // Otherwise fetch from API
    const fetchSubcategories = async () => {
      try {
        setLoading(true);
        const url = category
          ? `/api/products?getSubcategoriesWithDetails=true&category=${encodeURIComponent(category)}`
          : '/api/products?getSubcategoriesWithDetails=true';
        
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error('Failed to fetch subcategories');
        }
        
        const data = await response.json();
        let subs = data.subcategories || [];
        
        if (limit) {
          subs = subs.slice(0, limit);
        }
        
        setSubcategories(subs);
      } catch (err) {
        console.error('Error fetching subcategories:', err);
        setError('Failed to load subcategories');
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
  }, [category, limit, propSubcategories]);

  if (loading) {
    return <SubcategoryGridSkeleton columns={columns} />;
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-muted dark:text-muted-dark">{error}</p>
      </div>
    );
  }

  if (subcategories.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted dark:text-muted-dark">No subcategories found</p>
      </div>
    );
  }

  const gridCols: Record<number, string> = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4 sm:gap-6`}>
      {subcategories.map((subcategory) => (
        <SubcategoryCard
          key={`${subcategory.categorySlug}-${subcategory.slug}`}
          {...subcategory}
          productCount={showProductCount ? subcategory.productCount : 0}
        />
      ))}
    </div>
  );
}

// Loading Skeleton Component
function SubcategoryGridSkeleton({ columns }: { columns: number }) {
  const gridCols: Record<number, string> = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  const skeletonCount = columns === 2 ? 4 : columns === 3 ? 6 : 8;

  return (
    <div className={`grid ${gridCols[columns]} gap-4 sm:gap-6`}>
      {[...Array(skeletonCount)].map((_, i) => (
        <div key={i} className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden animate-pulse">
          <div className="p-5">
            <div className="w-14 h-14 bg-gray-200 dark:bg-gray-800 rounded-xl mb-3" />
            <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/2 mb-2" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
          </div>
          <div className="h-40 bg-gray-200 dark:bg-gray-800" />
        </div>
      ))}
    </div>
  );
}

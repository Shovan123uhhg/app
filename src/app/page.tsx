"use client";

import { useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { homeSections } from '@/data/homeCategories';
import HomeCategoryCard from '@/components/home/HomeCategoryCard';
import NewCategorySection from '@/components/home/NewCategorySection';
import { Product } from '@/lib/mongodb/models/Product';
import HeroSection from '@/components/home/HeroSection';

// Lazy load below-fold product sections for better performance
const ProductSection = dynamic(
  () => import('@/components/home/ProductSection').then(mod => mod.default),
  { 
    loading: () => <ProductSectionSkeleton />,
    ssr: false 
  }
);

// Skeleton loader for product sections
function ProductSectionSkeleton() {
  return (
    <section className="py-8 md:py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Skeleton */}
        <div className="flex items-center justify-between mb-4 md:mb-6 lg:mb-8">
          <div className="h-6 sm:h-7 md:h-8 w-32 sm:w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        </div>
        
        {/* Product Grid Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Default hero slide
const defaultHeroSlide = {
  id: '1',
  imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=600&fit=crop',
  title: 'Summer Collection 2024',
  subtitle: 'Discover the latest trends with up to 50% off',
  ctaText: 'Shop Now',
  ctaLink: '/categories'
};

export default function Home() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setAllProducts(data.products || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Split products into different sections
  // In a real app, these would come from separate API calls with sorting
  const getTrendingProducts = (products: Product[]) => {
    // For now, just take first 8 products as "trending"
    // TODO: Implement actual trending logic based on views/sales
    return products.slice(0, 8);
  };

  const getBestSellers = (products: Product[]) => {
    // For now, shuffle and take 8 products as "best sellers"
    // TODO: Implement actual best sellers logic based on sales count
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 8);
  };

  if (error) {
    return (
      <div className="bg-background dark:bg-background-dark min-h-screen">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-error text-xl mb-4">Error</div>
            <h2 className="text-lg font-semibold text-foreground dark:text-foreground-dark mb-2">
              Something went wrong
            </h2>
            <p className="text-muted dark:text-muted-dark mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background dark:bg-background-dark min-h-screen">
      {/* Hero Section */}
      <HeroSection />



      {/* Shop by Category Section - Just below carousel */}
      <NewCategorySection />

      {/* Main Content */}
      <main className="pb-8 md:pb-12">
        {/* Amazon-style Category Sections */}
        <div className="bg-gray-100 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {homeSections.map((section, index) => (
                <HomeCategoryCard key={index} section={section} />
              ))}
            </div>
          </div>
        </div>

        {/* Trending Products Section */}
        <ProductSection
          title="Trending Now"
          products={getTrendingProducts(allProducts)}
          viewAllLink="/search?sort=trending"
          loading={loading}
          emptyMessage="No trending products available"
        />

      </main>
    </div>
  );
}

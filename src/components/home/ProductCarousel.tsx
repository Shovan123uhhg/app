'use client';

import React, { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/lib/mongodb/models/Product';

interface ProductCarouselProps {
  products: Product[];
  title?: string;
  viewAllLink?: string;
  loading?: boolean;
  className?: string;
  /**
   * Autoplay delay in milliseconds (default: 4000)
   */
  autoplayDelay?: number;
  /**
   * Number of slides to show on different screen sizes
   */
  slidesToShow?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
}

/**
 * Product Carousel Component
 * - Mobile-first design with rounded corners
 * - Responsive slide behavior
 * - Autoplay with pause on hover
 * - Navigation controls and indicators
 */
export default function ProductCarousel({
  products,
  title,
  viewAllLink,
  loading = false,
  className = '',
  autoplayDelay = 4000,
  slidesToShow = {
    mobile: 1,
    tablet: 2,
    desktop: 4
  }
}: ProductCarouselProps) {
  // Calculate slides to show based on window width with defaults
  const [slidesToShowCount, setSlidesToShowCount] = useState(slidesToShow.mobile || 1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesToShowCount(slidesToShow.desktop || 4);
      } else if (window.innerWidth >= 768) {
        setSlidesToShowCount(slidesToShow.tablet || 2);
      } else {
        setSlidesToShowCount(slidesToShow.mobile || 1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [slidesToShow]);

  const safeSlidesToShowCount = slidesToShowCount || 1;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      slidesToScroll: 1,
      loop: products.length > safeSlidesToShowCount,
      align: 'start'
    },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    const onInit = () => setScrollSnaps(emblaApi.scrollSnapList());

    onInit();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onInit);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onInit);
    };
  }, [emblaApi]);

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  const scrollTo = (index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  };

  // Loading state
  if (loading) {
    return (
      <section className={`py-8 md:py-10 lg:py-14 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header Skeleton */}
          <div className="flex items-center justify-between mb-6">
            <div className="h-6 sm:h-7 md:h-8 w-32 sm:w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
            {viewAllLink && (
              <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
            )}
          </div>

          {/* Carousel Skeleton */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div className="flex gap-4">
                {Array.from({ length: slidesToShowCount }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-[0_0_calc(100%/var(--slides-to-show))] min-w-0"
                    style={{ '--slides-to-show': slidesToShowCount } as React.CSSProperties}
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
                      <div className="aspect-square bg-gray-200 dark:bg-gray-700 animate-pulse" />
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
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (products.length === 0) {
    return (
      <section className={`py-8 md:py-10 lg:py-14 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">No products available</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-8 md:py-10 lg:py-14 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          {title && (
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground dark:text-foreground-dark">
              {title}
            </h2>
          )}
          {viewAllLink && (
            <a
              href={viewAllLink}
              className="text-primary text-sm font-medium hover:underline flex items-center gap-1 transition-colors"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Product Carousel */}
        <div className="relative">
          {/* Carousel Container */}
          <div
            className="overflow-hidden rounded-2xl"
            ref={emblaRef}
          >
            <div className="flex gap-4">
              {products.map((product) => (
                <div
                  key={product._id.toString()}
                  className="flex-[0_0_calc(100%/var(--slides-to-show))] min-w-0"
                  style={{ '--slides-to-show': safeSlidesToShowCount } as React.CSSProperties}
                >
                  <ProductCard product={product} showAddToCart={true} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          {products.length > slidesToShowCount && (
            <>
              <button
                onClick={scrollPrev}
                className="absolute top-1/2 -left-2 md:-left-4 transform -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors z-10"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-700 dark:text-gray-300" />
              </button>
              <button
                onClick={scrollNext}
                className="absolute top-1/2 -right-2 md:-right-4 transform -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors z-10"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </>
          )}

          {/* Indicators */}
          {products.length > slidesToShowCount && scrollSnaps.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === selectedIndex
                      ? 'bg-primary w-6 rounded'
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Compact version for smaller spaces
 */
export function CompactProductCarousel({
  products,
  title,
  viewAllLink,
  loading = false,
  className = '',
  autoplayDelay = 4000
}: Omit<ProductCarouselProps, 'slidesToShow'>) {
  return (
    <ProductCarousel
      products={products}
      title={title}
      viewAllLink={viewAllLink}
      loading={loading}
      className={className}
      autoplayDelay={autoplayDelay}
      slidesToShow={{
        mobile: 1,
        tablet: 2,
        desktop: 3
      }}
    />
  );
}

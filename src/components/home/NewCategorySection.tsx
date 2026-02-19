'use client';

import Link from 'next/link';
import Image from 'next/image';
import { homeCategoriesNew } from '@/data/homeCategoriesNew';

interface CategoryItem {
  name: string;
  image: string;
  slug: string;
}

interface CategorySectionProps {
  categories?: CategoryItem[];
  title?: string;
  className?: string;
}

/**
 * New Category Section Component
 * - Horizontal scroll on mobile with rounded images
 * - Grid layout on desktop with rounded cards
 * - Mobile-friendly responsive design
 */
export default function NewCategorySection({ 
  categories,
  title = 'Shop by Category',
  className = ''
}: CategorySectionProps) {
  // Use provided categories or fall back to default categories
  const displayCategories = categories || homeCategoriesNew;

  return (
    <section className={`py-8 md:py-10 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground dark:text-foreground-dark">
            {title}
          </h2>
          <Link
            href="/search?q=SHOE"
            className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
          >
            View All Categories
          </Link>
        </div>

        {/* Mobile: Horizontal Scroll Container */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-4 lg:grid-cols-8 md:gap-6 lg:gap-8">
          {displayCategories.map((category, index) => (
            <Link
              key={category.slug || index}
              href={`/search?q=${encodeURIComponent(category.name)}`}
              className="flex-shrink-0 w-24 sm:w-auto snap-start md:snap-none"
            >
              <div className="flex flex-col items-center text-center group">
                {/* Image Container */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-3 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 128px"
                  />
                </div>
                
                {/* Category Name */}
                <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 max-w-full px-1">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { ChevronRight, Shirt, Zap, Home, Monitor, Gamepad2, Headphones, Camera, Utensils, Lamp, Sofa, BedDouble, Dumbbell, Mountain, Users } from 'lucide-react';
import { mainCategories } from '@/config/navigation';

interface Category {
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  subcategories?: string[];
}

interface CategorySectionProps {
  categories?: Category[];
  title?: string;
  className?: string;
}

// Map icon names to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Shirt': Shirt,
  'Zap': Zap,
  'Home': Home,
  'Monitor': Monitor,
  'Gamepad2': Gamepad2,
  'Headphones': Headphones,
  'Camera': Camera,
  'Utensils': Utensils,
  'Lamp': Lamp,
  'Sofa': Sofa,
  'BedDouble': BedDouble,
  'Dumbbell': Dumbbell,
  'Mountain': Mountain,
  'Users': Users,
};

/**
 * Category Section Component
 * - Horizontal scroll on mobile with snap points
 * - 4-column grid on desktop
 * - Rounded cards with hover effects
 */
export default function CategorySection({ 
  categories,
  title = 'Shop by Category',
  className = ''
}: CategorySectionProps) {
  // Use provided categories or fall back to mainCategories from config
  const displayCategories = categories || mainCategories.map(cat => ({
    name: cat.name,
    slug: cat.href.replace('/categories/', ''),
    icon: cat.icon?.displayName || cat.icon?.name || 'ShoppingCart',
    image: cat.categoryImage,
    subcategories: cat.children?.map(c => c.name)
  }));

  return (
    <section className={`py-8 md:py-10 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground dark:text-foreground-dark">
            {title}
          </h2>
          <Link
            href="/categories"
            className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: Horizontal Scroll Container */}
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-4 md:gap-6 lg:gap-8">
          {displayCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon || ''] || Shirt;
            
            return (
              <Link
                key={category.slug || index}
                href={`/categories/${category.slug}`}
                className="flex-shrink-0 w-28 sm:w-auto snap-start md:snap-none"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-lg border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:scale-105 cursor-pointer h-full flex flex-col items-center text-center group">
                  {/* Icon Container */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  
                  {/* Category Name */}
                  <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white line-clamp-2">
                    {category.name}
                  </h3>
                  
                  {/* Subcategory count (if available) */}
                  {category.subcategories && category.subcategories.length > 0 && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {category.subcategories.length} items
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Category Card with Image Background
 * For a more visual category display
 */
export function CategoryCardWithImage({ category }: { category: Category }) {
  return (
    <Link href={`/categories/${category.slug}`}>
      <div className="relative h-32 sm:h-40 rounded-2xl overflow-hidden group cursor-pointer">
        {/* Background Image */}
        {category.image && (
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
          <h3 className="text-sm sm:text-base font-bold text-white">
            {category.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}
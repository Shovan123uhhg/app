"use client";

import Image from 'next/image';
import * as Icons from 'lucide-react';
import Link from 'next/link';

interface SubcategoryCardProps {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  productCount: number;
  image: string;
  icon?: string;
  description?: string;
}

// Dynamic icon resolver - maps icon names to lucide-react components
function getIconComponent(iconName?: string): React.ComponentType<{ className?: string }> {
  if (!iconName) return Icons.ShoppingCart;
  
  // Map common icon names to their lucide-react equivalents
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'Shirt': Icons.Shirt,
    'Zap': Icons.Zap,
    'Home': Icons.Home,
    'Monitor': Icons.Monitor,
    'Gamepad2': Icons.Gamepad2,
    'Headphones': Icons.Headphones,
    'Camera': Icons.Camera,
    'Utensils': Icons.Utensils,
    'Lamp': Icons.Lamp,
    'Sofa': Icons.Sofa,
    'BedDouble': Icons.BedDouble,
    'ShoppingCart': Icons.ShoppingCart,
  };
  
  return iconMap[iconName] || Icons.ShoppingCart;
}

export default function SubcategoryCard({
  name,
  slug,
  category,
  categorySlug,
  productCount,
  image,
  icon,
  description,
}: SubcategoryCardProps) {
  const IconComponent = getIconComponent(icon);
  const href = `/categories/${categorySlug}/${slug}`;

  return (
    <Link href={href} className="group block h-full">
      <article className="relative bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        
        {/* Top Section: Icon and Content */}
        <div className="p-4 sm:p-5 flex-grow">
          {/* Icon Container */}
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 dark:bg-primary/20 mb-3 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors">
            <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-primary dark:text-primary" />
          </div>
          
          {/* Subcategory Name */}
          <h3 className="text-base sm:text-lg font-semibold text-foreground dark:text-foreground-dark mb-1 group-hover:text-primary dark:group-hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>
          
          {/* Category Label */}
          <p className="text-xs text-muted dark:text-muted-dark mb-2">
            in {category}
          </p>
          
          {/* Optional Description */}
          {description && (
            <p className="text-sm text-muted dark:text-muted-dark line-clamp-2 mb-2">
              {description}
            </p>
          )}
          
          {/* Product Count Badge */}
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-muted dark:text-muted-dark">
            {productCount} {productCount === 1 ? 'product' : 'products'}
          </span>
        </div>

        {/* Bottom Section: Realistic Image */}
        <div className="relative h-32 sm:h-40 md:h-44 overflow-hidden">
          {/* Image Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent z-10" />
          
          {/* Image */}
          <Image
            src={image}
            alt={`${name} - ${category}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            quality={75}
          />
          
          {/* Hover Indicator */}
          <div className="absolute bottom-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white/90 dark:bg-gray-900/90 text-foreground dark:text-foreground-dark shadow-lg backdrop-blur-sm">
              Shop Now
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

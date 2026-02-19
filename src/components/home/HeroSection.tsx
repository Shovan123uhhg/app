'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
}

interface HeroSectionProps {
  slides?: HeroSlide[];
  className?: string;
}

/**
 * Hero Section Component
 * - Mobile-first design with responsive heights
 * - Clean minimal design with single CTA
 * - Rounded corners and subtle gradient overlay
 */
export default function HeroSection({ 
  slides,
  className = '' 
}: HeroSectionProps) {
  // Default hero content if no slides provided
  const defaultSlide: HeroSlide = {
    id: 'default',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=600&fit=crop',
    title: 'Summer Collection 2024',
    subtitle: 'Discover the latest trends with up to 50% off',
    ctaText: 'Shop Now',
    ctaLink: '/categories'
  };

  const heroSlide = slides?.[0] || defaultSlide;

  return (
    <section className={`relative w-full ${className}`}>
      <div className="relative h-56 sm:h-64 md:h-80 lg:h-96 w-full overflow-hidden rounded-none sm:rounded-2xl mx-0 sm:mx-4 md:mx-6 lg:mx-8">
        {/* Background Image */}
        <img
          src={heroSlide.imageUrl}
          alt={heroSlide.title}
          className="w-full h-full object-cover"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 lg:p-10">
          <div className="max-w-7xl mx-auto w-full">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3 max-w-lg md:max-w-xl">
              {heroSlide.title}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/90 mb-4 sm:mb-6 max-w-md">
              {heroSlide.subtitle}
            </p>
            
            {/* CTA Button */}
            {heroSlide.ctaText && heroSlide.ctaLink && (
              <Link
                href={heroSlide.ctaLink}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-primary text-white rounded-xl font-semibold text-sm sm:text-base hover:bg-primary-hover active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {heroSlide.ctaText}
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Multi-slide Hero with auto-rotation
 * For when multiple slides are needed
 */
export function HeroSectionWithSlides({ 
  slides,
  className = '' 
}: HeroSectionProps) {
  // For now, just use the first slide
  // In the future, this could implement a subtle auto-slider
  return <HeroSection slides={slides} className={className} />;
}
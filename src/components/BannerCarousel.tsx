'use client';

import React, { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

interface Banner {
  id: string;
  imageUrl: string;
  altText: string;
  link?: string;
  title?: string;
  subtitle?: string;
}

interface BannerCarouselProps {
  banners: Banner[];
  title?: string;
}

const BannerCarousel: React.FC<BannerCarouselProps> = ({ 
  banners, 
  title 
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll: 1,
    loop: true
  }, [Autoplay({ delay: 4000, stopOnInteraction: true })]);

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

  const scrollTo = (index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  };

  return (
    <div className="w-full bg-white py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
        )}
        
        <div className="relative">
          <div 
            className="overflow-hidden rounded-2xl shadow-lg"
            ref={emblaRef}
          >
            <div className="flex">
              {banners.map((banner) => (
                <div key={banner.id} className="flex-[0_0_100%] min-w-0">
                  <a 
                    href={banner.link || '#'} 
                    className="block relative group"
                  >
                    <img 
                      src={banner.imageUrl} 
                      alt={banner.altText} 
                      className="w-full h-64 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {banner.title && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                        <div className="p-6 md:p-8 text-white">
                          <h3 className="text-xl md:text-3xl font-bold mb-2">{banner.title}</h3>
                          {banner.subtitle && (
                            <p className="text-sm md:text-base opacity-90">{banner.subtitle}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === selectedIndex ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerCarousel;

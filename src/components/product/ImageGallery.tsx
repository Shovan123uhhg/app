'use client';

import { useState } from 'react';
import { Variant } from '@/lib/mongodb/models/Product';

interface ImageGalleryProps {
  variants: Variant[];
  selectedColor: string;
  productName: string;
}

export default function ImageGallery({ variants, selectedColor, productName }: ImageGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  // Get images from selected variant or first variant
  const selectedVariant = variants.find(v => v.color === selectedColor) || variants[0];
  const images = selectedVariant?.images || [];
  const currentImage = images[selectedImageIndex] || images[0] || '/placeholder.jpg';
  
  // Collect all unique images from all variants for thumbnails
  const allImages = variants.flatMap(v => v.images);
  const uniqueImages = [...new Set(allImages)];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative group bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="relative aspect-square">
          <img
            src={currentImage}
            alt={`${productName} - Image ${selectedImageIndex + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = '/placeholder.jpg';
            }}
          />
          
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Image Counter */}
          {images.length > 1 && (
            <div className="absolute bottom-4 right-4 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
              {selectedImageIndex + 1} / {images.length}
            </div>
          )}
        </div>
      </div>

      {/* Thumbnail Strip - Variant Images */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              onClick={() => setSelectedImageIndex(index)}
              className={`
                relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200
                ${selectedImageIndex === index 
                  ? 'border-orange-500 ring-2 ring-orange-200 dark:ring-orange-800' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}
              `}
            >
              <img
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.jpg';
                }}
              />
            </button>
          ))}
        </div>
      )}

      {/* All Variant Images (if multiple variants exist) */}
      {variants.length > 1 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            More Images
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {uniqueImages.slice(0, 10).map((image, index) => (
              <button
                key={`all-${image}-${index}`}
                onClick={() => {
                  // Find which variant has this image
                  const variantWithImage = variants.find(v => v.images.includes(image));
                  if (variantWithImage) {
                    const imageIndex = variantWithImage.images.indexOf(image);
                    // This would need to trigger parent state update for selectedColor
                    // For now, just update the image index if it's in current variant
                    if (variantWithImage.color === selectedColor) {
                      setSelectedImageIndex(imageIndex);
                    }
                  }
                }}
                className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-orange-400 transition-colors"
              >
                <img
                  src={image}
                  alt={`${productName} variant ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '/placeholder.jpg';
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, ShoppingCart, Shirt, Zap, Home, TrendingUp, Shield, Truck, RotateCcw, Monitor, Gamepad2, Headphones, Camera, Utensils, Lamp, Sofa, BedDouble } from 'lucide-react';
import { mainCategories } from '@/config/navigation';

interface Category {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: Category[];
  categoryImage?: string;
  subcategoryImage?: string;
}

export default function CategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/products?getCategoriesWithSubcategories=true');
        if (response.ok) {
          const data = await response.json();
          // Map backend category data to NavItem format with icons
          const categoriesWithIcons = data.categoriesWithSubcategories.map((item: any) => {
            const baseCategory = mainCategories.find(cat => cat.name.toLowerCase() === item.category.toLowerCase());
            return {
              name: item.category,
              href: `/categories/${item.category.toLowerCase().replace(/\s+/g, '-')}`,
              icon: baseCategory?.icon || ShoppingCart,
              categoryImage: baseCategory?.categoryImage || '/placeholder-category.jpg',
              children: item.subcategories.map((subcategory: string) => {
                // Find subcategory in mainCategories for icon
                const parentCategory = mainCategories.find(cat => cat.name.toLowerCase() === item.category.toLowerCase());
                const subcatItem = parentCategory?.children?.find(sub => sub.name.toLowerCase() === subcategory.toLowerCase());
                return {
                  name: subcategory,
                  href: `/categories/${item.category.toLowerCase().replace(/\s+/g, '-')}/${subcategory.toLowerCase().replace(/\s+/g, '-')}`,
                  icon: subcatItem?.icon || ShoppingCart,
                  subcategoryImage: subcatItem?.subcategoryImage || '/placeholder-subcategory.jpg'
                };
              })
            };
          });
          setCategories(categoriesWithIcons);
        } else {
          // Fallback to static configuration if API fails
          setCategories(mainCategories);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
        setCategories(mainCategories);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryClick = (categoryName: string) => {
    setExpandedCategory(expandedCategory === categoryName ? null : categoryName);
  };

  const handleNavigate = (path: string) => {
    router.push(path);
    setIsMobileMenuOpen(false);
    setExpandedCategory(null);
  };

  // Icon mapping for categories
  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName.toLowerCase()) {
      case "men's fashion":
      case "women's fashion":
        return Shirt;
      case "electronics":
      case "sports & outdoors":
        return Zap;
      case "home & living":
        return Home;
      default:
        return ShoppingCart;
    }
  };

  if (loading) {
    return (
      <div className="bg-background dark:bg-background-dark">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted dark:text-muted-dark">Loading categories...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background dark:bg-background-dark min-h-screen">
      {/* Mobile Header */}
      <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground dark:text-foreground-dark">Categories</h1>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:block bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-foreground-dark">Categories</h1>
          <p className="text-muted dark:text-muted-dark mt-2">Browse products by category</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Navigation Toggle */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 rounded-lg shadow-md dark:shadow-lg"
          >
            <span className="font-medium text-foreground dark:text-foreground-dark">Categories</span>
            <ChevronRight 
              className={`h-5 w-5 text-muted dark:text-muted-dark transition-transform ${
                isMobileMenuOpen ? 'rotate-90' : ''
              }`} 
            />
          </button>
        </div>

        {/* Categories Grid - Desktop */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div 
              key={category.name} 
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md dark:shadow-lg overflow-hidden transition-all duration-300 hover:shadow-lg dark:hover:shadow-xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-primary/10 dark:bg-primary/20 rounded-lg">
                      {category.icon ? (
                        <category.icon className="h-6 w-6 text-primary dark:text-primary" />
                      ) : (
                        <ShoppingCart className="h-6 w-6 text-primary dark:text-primary" />
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-foreground dark:text-foreground-dark">
                      {category.name}
                    </h2>
                  </div>
                  {category.children && category.children.length > 0 && (
                    <ChevronRight className="h-5 w-5 text-muted dark:text-muted-dark" />
                  )}
                </div>
                
                {category.children && category.children.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {category.children.map((subcategory) => (
                      <button
                        key={subcategory.name}
                        onClick={() => handleNavigate(subcategory.href)}
                        className="flex items-center justify-between w-full px-4 py-2 text-left rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <span className="text-muted dark:text-muted-dark">{subcategory.name}</span>
                        <ChevronRight className="h-4 w-4 text-muted dark:text-muted-dark" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/50">
                <button
                  onClick={() => handleNavigate(category.href)}
                  className="flex items-center space-x-2 text-primary dark:text-primary hover:text-primary-hover dark:hover:text-primary-hover transition-colors"
                >
                  <span className="text-sm font-medium">Browse All</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden space-y-2 mb-8">
            {categories.map((category) => (
              <div key={category.name} className="bg-white dark:bg-gray-900 rounded-lg shadow-md dark:shadow-lg overflow-hidden">
                <button
                  onClick={() => handleCategoryClick(category.name)}
                  className="flex items-center justify-between w-full px-4 py-3"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                      {category.icon ? (
                        <category.icon className="h-5 w-5 text-primary dark:text-primary" />
                      ) : (
                        <ShoppingCart className="h-5 w-5 text-primary dark:text-primary" />
                      )}
                    </div>
                    <span className="font-medium text-foreground dark:text-foreground-dark">
                      {category.name}
                    </span>
                  </div>
                  {category.children && category.children.length > 0 && (
                    <ChevronRight 
                      className={`h-5 w-5 text-muted dark:text-muted-dark transition-transform ${
                        expandedCategory === category.name ? 'rotate-90' : ''
                      }`} 
                    />
                  )}
                </button>
                
                {category.children && category.children.length > 0 && expandedCategory === category.name && (
                  <div className="border-t border-gray-200 dark:border-gray-800">
                    {category.children.map((subcategory) => (
                      <button
                        key={subcategory.name}
                        onClick={() => handleNavigate(subcategory.href)}
                        className="flex items-center justify-between w-full px-4 py-3 text-left text-sm"
                      >
                        <span className="text-muted dark:text-muted-dark">{subcategory.name}</span>
                        <ChevronRight className="h-4 w-4 text-muted dark:text-muted-dark" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Featured Categories Section - Mobile */}
        {!isMobileMenuOpen && (
          <div className="md:hidden space-y-6">
            <h2 className="text-lg font-semibold text-foreground dark:text-foreground-dark px-4">
              Popular Categories
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {categories.slice(0, 4).map((category) => (
                <button
                  key={category.name}
                  onClick={() => handleNavigate(category.href)}
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-md dark:shadow-lg p-4 text-center transition-all duration-300 hover:shadow-lg dark:hover:shadow-xl"
                >
                  <div className="mx-auto mb-3 p-3 bg-primary/10 dark:bg-primary/20 rounded-lg w-fit">
                    {category.icon ? (
                      <category.icon className="h-6 w-6 text-primary dark:text-primary" />
                    ) : (
                      <ShoppingCart className="h-6 w-6 text-primary dark:text-primary" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-foreground dark:text-foreground-dark">
                    {category.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category Stats - Desktop */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md dark:shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Categories</p>
                <p className="text-2xl font-bold">{categories.length}</p>
              </div>
              <Shield className="h-8 w-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-md dark:shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Subcategories</p>
                <p className="text-2xl font-bold">
                  {categories.reduce((sum, cat) => sum + (cat.children?.length || 0), 0)}
                </p>
              </div>
              <Truck className="h-8 w-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md dark:shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Total Products</p>
                <p className="text-2xl font-bold">2,543</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-200" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

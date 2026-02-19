'use client';

import { useState } from 'react';

interface ProductTabsProps {
  description: string;
  specifications: string;
  brand: string;
  category: string;
  subcategory: string;
}

type TabType = 'description' | 'specifications';

export default function ProductTabs({ 
  description, 
  specifications, 
  brand, 
  category, 
  subcategory 
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('description');

  const tabs: { id: TabType; label: string }[] = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden">
      {/* Tab Headers */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 px-6 py-4 text-sm font-semibold transition-all duration-200 relative
              ${activeTab === tab.id 
                ? 'text-primary dark:text-primary hover:bg-primary/10 dark:hover:bg-primary/10' 
                : 'text-muted dark:text-muted-dark hover:text-foreground dark:hover:text-foreground-hover hover:bg-gray-50 dark:hover:bg-gray-700/50'}
            `}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {description}
            </p>
            
            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">Brand</span>
                <p className="font-medium text-gray-900 dark:text-white">{brand}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">Category</span>
                <p className="font-medium text-gray-900 dark:text-white">{category}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">Subcategory</span>
                <p className="font-medium text-gray-900 dark:text-white">{subcategory}</p>
              </div>
            </div>
          </div>
        )}

        {/* Specifications Tab */}
        {activeTab === 'specifications' && (
          <div className="space-y-4">
            {/* Parse specifications if they're in a structured format */}
            {specifications ? (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {specifications}
                </p>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 italic">
                No specifications available for this product.
              </p>
            )}

            {/* Product Attributes Table */}
            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                Product Attributes
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-100 dark:border-gray-700">
                      <td className="py-2 pr-4 text-gray-500 dark:text-gray-400 w-1/3">Brand</td>
                      <td className="py-2 text-gray-900 dark:text-white">{brand}</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-700">
                      <td className="py-2 pr-4 text-gray-500 dark:text-gray-400">Category</td>
                      <td className="py-2 text-gray-900 dark:text-white">{category}</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-700">
                      <td className="py-2 pr-4 text-gray-500 dark:text-gray-400">Subcategory</td>
                      <td className="py-2 text-gray-900 dark:text-white">{subcategory}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

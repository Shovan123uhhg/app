// Shared types for the application

export interface SearchSuggestion {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  subcategory?: string;
  type: 'product' | 'brand' | 'category' | 'subcategory' | 'view-all';
}

export interface NavItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface Category {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
  subcategories?: { name: string; href: string }[];
}

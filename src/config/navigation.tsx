import { 
  Home, 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  Shirt, 
  Zap, 
  Sofa, 
  Utensils, 
  Monitor, 
  Gamepad2, 
  Headphones, 
  Camera, 
  Dumbbell, 
  Mountain,
  Mail,
  Shield,
  MessageCircle
} from "lucide-react";

export const mainCategories = [
  {
    name: "Men's Fashion",
    href: "/categories/men-s-fashion",
    icon: Shirt,
    categoryImage: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&h=400&fit=crop&crop=center",
    image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&h=400&fit=crop&crop=center",
    children: [
      { name: "T-shirts", href: "/categories/men-s-fashion/t-shirts", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=400&fit=crop&crop=center" },
      { name: "Shirts", href: "/categories/men-s-fashion/shirts", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop&crop=center" },
      { name: "Pants", href: "/categories/men-s-fashion/pants", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1594633313277-34845e35a486?w=400&h=400&fit=crop&crop=center" },
      { name: "Jackets", href: "/categories/men-s-fashion/jackets", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&crop=center" }
    ],
    subcategories: [
      { name: "T-shirts", href: "/categories/men-s-fashion/t-shirts" },
      { name: "Shirts", href: "/categories/men-s-fashion/shirts" },
      { name: "Pants", href: "/categories/men-s-fashion/pants" },
      { name: "Jackets", href: "/categories/men-s-fashion/jackets" }
    ]
  },
  {
    name: "Women's Fashion",
    href: "/categories/women-s-fashion",
    icon: Shirt,
    categoryImage: "https://images.unsplash.com/photo-1529101091760-3f2917c472ef?w=800&h=400&fit=crop&crop=center",
    image: "https://images.unsplash.com/photo-1529101091760-3f2917c472ef?w=800&h=400&fit=crop&crop=center",
    children: [
      { name: "Dresses", href: "/categories/women-s-fashion/dresses", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=400&h=400&fit=crop&crop=center" },
      { name: "Tops", href: "/categories/women-s-fashion/tops", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1525507110-5f7101875417?w=400&h=400&fit=crop&crop=center" },
      { name: "Skirts", href: "/categories/women-s-fashion/skirts", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop&crop=center" },
      { name: "Jackets", href: "/categories/women-s-fashion/jackets", icon: Shirt, subcategoryImage: "https://images.unsplash.com/photo-1551524559-283c26a6a203?w=400&h=400&fit=crop&crop=center" }
    ],
    subcategories: [
      { name: "Dresses", href: "/categories/women-s-fashion/dresses" },
      { name: "Tops", href: "/categories/women-s-fashion/tops" },
      { name: "Skirts", href: "/categories/women-s-fashion/skirts" },
      { name: "Jackets", href: "/categories/women-s-fashion/jackets" }
    ]
  },
  {
    name: "Electronics",
    href: "/categories/electronics",
    icon: Zap,
    categoryImage: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=400&fit=crop&crop=center",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=400&fit=crop&crop=center",
    children: [
      { name: "Laptops", href: "/categories/electronics/laptops", icon: Monitor, subcategoryImage: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop&crop=center" },
      { name: "Smartphones", href: "/categories/electronics/smartphones", icon: Monitor, subcategoryImage: "https://images.unsplash.com/photo-1556656558-0f9367622a15?w=400&h=400&fit=crop&crop=center" },
      { name: "Cameras", href: "/categories/electronics/cameras", icon: Camera, subcategoryImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop&crop=center" },
      { name: "Headphones", href: "/categories/electronics/headphones", icon: Headphones, subcategoryImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&crop=center" }
    ],
    subcategories: [
      { name: "Laptops", href: "/categories/electronics/laptops" },
      { name: "Smartphones", href: "/categories/electronics/smartphones" },
      { name: "Cameras", href: "/categories/electronics/cameras" },
      { name: "Headphones", href: "/categories/electronics/headphones" }
    ]
  },
  {
    name: "Home & Living",
    href: "/categories/home-living",
    icon: Home,
    categoryImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=400&fit=crop&crop=center",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=400&fit=crop&crop=center",
    children: [
      { name: "Furniture", href: "/categories/home-living/furniture", icon: Sofa, subcategoryImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center" },
      { name: "Decor", href: "/categories/home-living/decor", icon: Sofa, subcategoryImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center" },
      { name: "Kitchen", href: "/categories/home-living/kitchen", icon: Utensils, subcategoryImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center" },
      { name: "Lighting", href: "/categories/home-living/lighting", icon: Zap, subcategoryImage: "https://images.unsplash.com/photo-1507473886847-56a531163751?w=400&h=400&fit=crop&crop=center" }
    ],
    subcategories: [
      { name: "Furniture", href: "/categories/home-living/furniture" },
      { name: "Decor", href: "/categories/home-living/decor" },
      { name: "Kitchen", href: "/categories/home-living/kitchen" },
      { name: "Lighting", href: "/categories/home-living/lighting" }
    ]
  },
  {
    name: "Sports & Outdoors",
    href: "/categories/sports-outdoors",
    icon: Dumbbell,
    categoryImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop&crop=center",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop&crop=center",
    children: [
      { name: "Fitness", href: "/categories/sports-outdoors/fitness", icon: Dumbbell, subcategoryImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&crop=center" },
      { name: "Outdoor", href: "/categories/sports-outdoors/outdoor", icon: Mountain, subcategoryImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop&crop=center" },
      { name: "Sports", href: "/categories/sports-outdoors/sports", icon: Dumbbell, subcategoryImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop&crop=center" },
      { name: "Gaming", href: "/categories/sports-outdoors/gaming", icon: Gamepad2, subcategoryImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop&crop=center" }
    ],
    subcategories: [
      { name: "Fitness", href: "/categories/sports-outdoors/fitness" },
      { name: "Outdoor", href: "/categories/sports-outdoors/outdoor" },
      { name: "Sports", href: "/categories/sports-outdoors/sports" },
      { name: "Gaming", href: "/categories/sports-outdoors/gaming" }
    ]
  }
];

export const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Categories", href: "/categories", icon: Menu },
];

export const trustSignals = [
  { name: "Free Shipping", description: "on orders over $50", icon: Mail },
  { name: "Secure Payment", description: "100% secure checkout", icon: Shield },
  { name: "24/7 Support", description: "contact us anytime", icon: MessageCircle },
];

export const bottomNavItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Search", href: "/search", icon: Search },
  { name: "Cart", href: "/cart", icon: ShoppingCart },
  { name: "Profile", href: "/profile", icon: User },
];

# Homepage Redesign Plan

## Overview

This plan outlines the complete redesign of the homepage to be mobile-first, modern, and performant. The redesign focuses on improving visual hierarchy, spacing, and product discoverability.

## Current State Analysis

### Existing Components
- [`src/app/page.tsx`](src/app/page.tsx) - Current homepage with BannerCarousel and ProductList
- [`src/components/products/ProductCard.tsx`](src/components/products/ProductCard.tsx) - Product card with 4:3 aspect ratio
- [`src/components/products/ProductList.tsx`](src/components/products/ProductList.tsx) - Simple grid layout
- [`src/components/BannerCarousel.tsx`](src/components/BannerCarousel.tsx) - Embla-based carousel with autoplay

### Backend Capabilities
- [`/api/products`](src/app/api/products/route.ts) endpoint supports:
  - `?category=<category>` - Filter by category
  - `?subcategory=<subcategory>` - Filter by subcategory
  - `?search=<query>` - Search products
  - `?getCategories=true` - Get all categories
  - `?getCategoriesWithSubcategories=true` - Get categories with subcategories

---

## Architecture Design

### Component Structure

```
src/
├── app/
│   └── page.tsx                    # Main homepage (redesigned)
├── components/
│   ├── home/
│   │   ├── HeroSection.tsx         # New: Minimal hero banner
│   │   ├── CategorySection.tsx     # New: Category cards with scroll/grid
│   │   ├── ProductSection.tsx      # New: Reusable product section
│   │   └── index.ts                # Exports
│   ├── products/
│   │   ├── ProductCard.tsx         # Improved product card
│   │   └── ProductGrid.tsx         # New: Responsive grid component
│   └── BannerCarousel.tsx          # Keep existing (already good)
```

---

## Detailed Component Specifications

### 1. HeroSection Component

**File:** `src/components/home/HeroSection.tsx`

**Purpose:** Clean, minimal hero banner with mobile-first design

**Design Specs:**
- Height: `h-48 sm:h-64 md:h-80 lg:h-96` (mobile-friendly, not oversized)
- Single CTA button with high contrast
- Rounded corners: `rounded-2xl`
- Optional subtle auto-slider (reuse BannerCarousel logic if needed)
- Minimal text overlay

**Props Interface:**
```typescript
interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  imageUrl?: string;
}
```

**Tailwind Classes:**
```css
/* Container */
relative h-48 sm:h-64 md:h-80 lg:h-96 w-full rounded-2xl overflow-hidden

/* Overlay */
absolute inset-0 bg-gradient-to-t from-black/60 to-transparent

/* Content */
absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8

/* CTA Button */
px-6 py-3 bg-primary text-white rounded-xl font-semibold 
hover:bg-primary-hover transition-all duration-300 
shadow-lg hover:shadow-xl active:scale-95
```

---

### 2. CategorySection Component

**File:** `src/components/home/CategorySection.tsx`

**Purpose:** Display categories with horizontal scroll on mobile, grid on desktop

**Design Specs:**
- Mobile: Horizontal scroll with snap points
- Desktop: 4-column grid
- Rounded cards with hover scale effect
- Category icons from Lucide

**Props Interface:**
```typescript
interface CategorySectionProps {
  categories: CategoryWithSubcategories[];
  title?: string;
}

interface CategoryWithSubcategories {
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  subcategories?: string[];
}
```

**Tailwind Classes:**
```css
/* Mobile Scroll Container */
flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory 
scrollbar-hide -mx-4 px-4

/* Desktop Grid */
sm:grid sm:grid-cols-2 md:grid-cols-4 sm:gap-6

/* Category Card */
flex-shrink-0 w-28 sm:w-auto 
bg-white dark:bg-gray-800 
rounded-2xl p-4 
shadow-sm hover:shadow-lg 
transition-all duration-300 
hover:scale-105 cursor-pointer
snap-start

/* Icon Container */
w-12 h-12 mx-auto mb-3 rounded-xl 
bg-primary/10 flex items-center justify-center
```

---

### 3. ProductSection Component

**File:** `src/components/home/ProductSection.tsx`

**Purpose:** Reusable section for displaying product grids with title and View All

**Design Specs:**
- Section title left-aligned
- View All button right-aligned
- Responsive product grid
- Lazy loading support

**Props Interface:**
```typescript
interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
  loading?: boolean;
  emptyMessage?: string;
}
```

**Layout Structure:**
```jsx
<section className="py-10 md:py-14">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="flex items-center justify-between mb-6 md:mb-8">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
        {title}
      </h2>
      <Link 
        href={viewAllLink}
        className="text-primary font-medium hover:underline"
      >
        View All →
      </Link>
    </div>
    
    {/* Product Grid */}
    <ProductGrid products={products} />
  </div>
</section>
```

---

### 4. ProductGrid Component

**File:** `src/components/products/ProductGrid.tsx`

**Purpose:** Responsive grid for product cards

**Design Specs:**
- Mobile: 2-column compact grid
- Tablet: 2-column with more spacing
- Desktop: 4-column grid
- Consistent gaps

**Props Interface:**
```typescript
interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  columns?: {
    mobile?: 2;
    tablet?: 2;
    desktop?: 4;
  };
}
```

**Tailwind Classes:**
```css
/* Grid Container */
grid grid-cols-2 md:grid-cols-4 
gap-3 sm:gap-4 md:gap-6 lg:gap-8

/* Alternative for tablet 2-column */
/* grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 */
```

---

### 5. ProductCard Improvements

**File:** `src/components/products/ProductCard.tsx`

**Improvements Needed:**

1. **Aspect Ratio Change:**
   - Current: `aspect-[4/3]`
   - New: `aspect-square` or `aspect-[4/5]` (taller for better product display)

2. **Add Wishlist Icon:**
   - Position: Top-right corner
   - Style: Heart icon with hover animation
   - State: Toggle filled/outlined

3. **Improved Hover Effects:**
   - Shadow: `hover:shadow-xl`
   - Scale: `hover:scale-[1.02]`
   - Border: Subtle border highlight

4. **Price Styling:**
   - Selling price: Bold, larger
   - Original price: Strikethrough, muted
   - Discount badge: Gradient background

5. **Add to Cart Button:**
   - Modern style with icon
   - Hover animation
   - Mobile-friendly tap target

**Updated Tailwind Classes:**
```css
/* Card Container */
group bg-white dark:bg-gray-800 
rounded-2xl shadow-sm overflow-hidden
border border-gray-100 dark:border-gray-700
hover:shadow-xl hover:border-primary/20
transition-all duration-300

/* Image Container */
relative aspect-square overflow-hidden bg-gray-50
rounded-t-2xl

/* Image */
object-cover transition-transform duration-500 
group-hover:scale-110

/* Wishlist Button */
absolute top-3 right-3 z-10
w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm
flex items-center justify-center
shadow-md hover:shadow-lg hover:bg-white
transition-all duration-300

/* Add to Cart Button */
mt-3 w-full py-2.5 px-4
bg-primary text-white rounded-xl font-medium
hover:bg-primary-hover active:scale-98
transition-all duration-300
flex items-center justify-center gap-2
```

---

## Homepage Layout Structure

### Updated `src/app/page.tsx`

```jsx
export default function Home() {
  // State for different product sections
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  return (
    <div className="bg-background dark:bg-background-dark min-h-screen">
      {/* Hero Section - Clean minimal banner */}
      <HeroSection 
        title="Summer Collection 2024"
        subtitle="Discover the latest trends"
        ctaText="Shop Now"
        ctaLink="/categories"
      />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Section */}
        <section className="py-10 md:py-14">
          <CategorySection categories={categories} title="Shop by Category" />
        </section>

        {/* Trending Products */}
        <ProductSection 
          title="Trending Now"
          products={trendingProducts}
          viewAllLink="/search?sort=trending"
        />

        {/* New Arrivals */}
        <ProductSection 
          title="New Arrivals"
          products={newArrivals}
          viewAllLink="/search?sort=newest"
        />

        {/* Best Sellers */}
        <ProductSection 
          title="Best Sellers"
          products={bestSellers}
          viewAllLink="/search?sort=bestsellers"
        />

      </main>
    </div>
  );
}
```

---

## Responsive Breakpoints

| Breakpoint | Grid Columns | Gap | Hero Height |
|------------|--------------|-----|-------------|
| Mobile (<640px) | 2 columns | gap-3 | h-48 |
| SM (640px+) | 2 columns | gap-4 | h-64 |
| MD (768px+) | 4 columns | gap-6 | h-80 |
| LG (1024px+) | 4 columns | gap-8 | h-96 |

---

## Data Fetching Strategy

### Backend API Calls

```typescript
// Fetch categories
const categories = await fetch('/api/products?getCategoriesWithSubcategories=true');

// Fetch trending products (by view count or sales)
const trending = await fetch('/api/products?sort=trending&limit=8');

// Fetch new arrivals (by creation date)
const newArrivals = await fetch('/api/products?sort=newest&limit=8');

// Fetch best sellers (by sales count)
const bestSellers = await fetch('/api/products?sort=bestsellers&limit=8');
```

### Backend Modifications Needed

Add sorting parameters to the products API:

```typescript
// In src/app/api/products/route.ts
const sort = searchParams.get('sort');
const limit = searchParams.get('limit') || 8;

if (sort === 'newest') {
  products = await ProductModel.find()
    .sort({ createdAt: -1 })
    .limit(parseInt(limit));
}
// Add other sort options as needed
```

---

## Performance Optimizations

### 1. Image Optimization
- Use `next/image` with proper `sizes` attribute
- Lazy load images below the fold
- Use WebP format where possible

### 2. Component Lazy Loading
```typescript
import dynamic from 'next/dynamic';

const ProductSection = dynamic(
  () => import('@/components/home/ProductSection'),
  { loading: () => <ProductSectionSkeleton /> }
);
```

### 3. Skeleton Loading States
Create skeleton components for:
- ProductCard skeleton
- CategoryCard skeleton
- ProductSection skeleton

---

## Mobile-First Considerations

### Touch Targets
- Minimum 44x44px for all interactive elements
- Adequate spacing between clickable items

### Scroll Behavior
- Smooth scroll for horizontal category scroll
- Snap points for better UX

### Typography Scale
- Mobile: text-sm to text-lg
- Desktop: text-base to text-3xl

### Spacing Scale
- Mobile: p-3, gap-3, py-10
- Desktop: p-6, gap-8, py-14

---

## Implementation Order

1. **Phase 1: Core Components**
   - [ ] Create ProductGrid component
   - [ ] Update ProductCard styling
   - [ ] Create HeroSection component

2. **Phase 2: Category Section**
   - [ ] Create CategorySection component
   - [ ] Implement horizontal scroll for mobile
   - [ ] Add hover effects and icons

3. **Phase 3: Product Sections**
   - [ ] Create ProductSection component
   - [ ] Implement Trending section
   - [ ] Implement New Arrivals section
   - [ ] Implement Best Sellers section

4. **Phase 4: Homepage Integration**
   - [ ] Update main page.tsx
   - [ ] Add data fetching logic
   - [ ] Implement loading states

5. **Phase 5: Polish & Testing**
   - [ ] Add skeleton loaders
   - [ ] Test responsive breakpoints
   - [ ] Optimize performance
   - [ ] Test touch interactions

---

## File Changes Summary

### New Files to Create
1. `src/components/home/HeroSection.tsx`
2. `src/components/home/CategorySection.tsx`
3. `src/components/home/ProductSection.tsx`
4. `src/components/home/index.ts`
5. `src/components/products/ProductGrid.tsx`
6. `src/components/skeletons/ProductCardSkeleton.tsx`

### Files to Modify
1. `src/app/page.tsx` - Complete redesign
2. `src/components/products/ProductCard.tsx` - Styling improvements
3. `src/app/api/products/route.ts` - Add sort and limit parameters

---

## Visual Hierarchy Diagram

```mermaid
graph TD
    A[Homepage] --> B[Hero Section]
    A --> C[Category Section]
    A --> D[Product Sections]
    
    B --> B1[Background Image]
    B --> B2[Gradient Overlay]
    B --> B3[Title + Subtitle]
    B --> B4[CTA Button]
    
    C --> C1[Section Title]
    C --> C2[Category Cards]
    C2 --> C2a[Icon]
    C2 --> C2b[Name]
    
    D --> D1[Trending Products]
    D --> D2[New Arrivals]
    D --> D3[Best Sellers]
    
    D1 --> E[Product Grid]
    D2 --> E
    D3 --> E
    
    E --> F[Product Card]
    F --> F1[Image with Wishlist]
    F --> F2[Brand + Rating]
    F --> F3[Product Name]
    F --> F4[Price Display]
    F --> F5[Add to Cart]
```

---

## Color Scheme Reference

| Element | Light Mode | Dark Mode |
|---------|------------|-----------|
| Background | #FFFFFF | #0A0A0A |
| Surface | #FFFFFF | #1F1F1F |
| Primary | #F97316 | #F97316 |
| Text Primary | #171717 | #EDEDED |
| Text Muted | #6B7280 | #9CA3AF |
| Border | #E5E7EB | #374151 |

---

## Next Steps

1. Review this plan and provide feedback
2. Switch to Code mode for implementation
3. Test each component individually
4. Integrate and test the complete homepage

# Related Products Implementation Plan

## Overview
Implement a mobile-friendly related products section on the product detail page that displays products from the same subcategory.

## Requirements Summary

| Requirement | Decision |
|-------------|----------|
| Matching Logic | Same subcategory (most specific match) |
| Mobile Layout | 2-column grid (consistent with other pages) |
| Product Count | 8 products |
| Navigation | "See more" link to subcategory page |
| Exclusion | Current product excluded from results |

## Architecture

### Component Structure

```mermaid
flowchart TD
    A[Product Detail Page] --> B[RelatedProducts Component]
    B --> C[Section Header with See More Link]
    B --> D[ProductGrid Component]
    D --> E[ProductCard x 8]
    B --> F[Loading Skeleton]
```

### Data Flow

```mermaid
sequenceDiagram
    participant PDP as Product Detail Page
    participant RP as RelatedProducts
    participant API as /api/products/related
    participant PS as productService
    participant DB as MongoDB

    PDP->>RP: Pass productId, category, subcategory
    RP->>API: GET /api/products/related?subcategory=X&exclude=Y
    API->>PS: getRelatedProducts
    PS->>DB: Find products with same subcategory
    DB-->>PS: Product array
    PS-->>API: Filtered products (exclude current)
    API-->>RP: JSON response
    RP-->>PDP: Render grid
```

## Implementation Details

### 1. Backend Changes

#### 1.1 Add `getRelatedProducts` Function

**File:** [`src/lib/mongodb/services/productService.ts`](src/lib/mongodb/services/productService.ts)

Add a new function to fetch related products:

```typescript
export async function getRelatedProducts(
    subcategory: string,
    excludeProductId: string,
    limit: number = 8
): Promise<Product[]> {
    try {
        await connectToDatabase();
        const products = await ProductModel.find({
            subcategory,
            _id: { $ne: excludeProductId },
            $or: [{ isActive: true }, { isActive: { $exists: false } }]
        })
        .sort({ createdAt: -1 })
        .limit(limit)
        .exec();
        return products.map(product => product.toObject({ flattenMaps: true }));
    } catch (error) {
        console.error('Error getting related products:', error);
        throw new Error('Failed to fetch related products');
    }
}
```

#### 1.2 Create API Endpoint

**File:** [`src/app/api/products/related/route.ts`](src/app/api/products/related/route.ts) (new file)

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { getRelatedProducts } from '@/lib/mongodb/services/productService';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const subcategory = searchParams.get('subcategory');
    const excludeId = searchParams.get('excludeId');
    const limit = searchParams.get('limit') || '8';

    if (!subcategory || !excludeId) {
        return NextResponse.json(
            { error: 'Missing required parameters' },
            { status: 400 }
        );
    }

    try {
        const products = await getRelatedProducts(
            subcategory,
            excludeId,
            parseInt(limit)
        );
        return NextResponse.json({ products });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch related products' },
            { status: 500 }
        );
    }
}
```

### 2. Frontend Changes

#### 2.1 Create RelatedProducts Component

**File:** [`src/components/product/RelatedProducts.tsx`](src/components/product/RelatedProducts.tsx) (new file)

Key features:
- Fetch related products on mount
- Display loading skeleton while fetching
- Use existing ProductGrid component for consistency
- Include section header with "See more" link
- Handle empty state gracefully

```typescript
interface RelatedProductsProps {
    productId: string;
    category: string;
    subcategory: string;
}
```

**Responsive Design:**
- Mobile (< 640px): 2-column grid with smaller cards
- Tablet (640px - 1024px): 3-column grid
- Desktop (> 1024px): 4-column grid

#### 2.2 Update Product Detail Page

**File:** [`src/app/product/[id]/page.tsx`](src/app/product/[id]/page.tsx)

Add the RelatedProducts component after the ProductTabs section:

```typescript
{/* Related Products Section */}
<div className="mt-12">
    <RelatedProducts
        productId={id}
        category={product.category}
        subcategory={product.subcategory}
    />
</div>
```

### 3. UI/UX Specifications

#### 3.1 Section Header

```
┌─────────────────────────────────────────────────────────────┐
│  Related Products                          See more →       │
├─────────────────────────────────────────────────────────────┤
│  [Product Grid]                                              │
└─────────────────────────────────────────────────────────────┘
```

- Title: "Related Products" (left-aligned)
- Link: "See more →" (right-aligned, links to subcategory page)
- Style: Consistent with existing section headers

#### 3.2 Mobile Grid Layout

```
┌──────────┬──────────┐
│ Product  │ Product  │
│   Card   │   Card   │
├──────────┼──────────┤
│ Product  │ Product  │
│   Card   │   Card   │
├──────────┼──────────┤
│ Product  │ Product  │
│   Card   │   Card   │
├──────────┼──────────┤
│ Product  │ Product  │
│   Card   │   Card   │
└──────────┴──────────┘
```

#### 3.3 Desktop Grid Layout

```
┌─────────┬─────────┬─────────┬─────────┐
│ Product │ Product │ Product │ Product │
├─────────┼─────────┼─────────┼─────────┤
│ Product │ Product │ Product │ Product │
└─────────┴─────────┴─────────┴─────────┘
```

### 4. Loading States

#### 4.1 Skeleton Component

Reuse existing skeleton pattern from ProductGrid:

```typescript
function RelatedProductsSkeleton() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl" />
                    <div className="p-2 space-y-2">
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    );
}
```

### 5. Edge Cases

| Scenario | Handling |
|----------|----------|
| No related products found | Show "No related products" message |
| Less than 8 products | Show available products |
| Network error | Show error state with retry option |
| Current product only in subcategory | Hide section entirely |

### 6. Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| `src/lib/mongodb/services/productService.ts` | Modify | Add `getRelatedProducts` function |
| `src/app/api/products/related/route.ts` | Create | New API endpoint |
| `src/components/product/RelatedProducts.tsx` | Create | New component |
| `src/app/product/[id]/page.tsx` | Modify | Integrate RelatedProducts |

### 7. Testing Checklist

- [ ] API returns correct products (same subcategory, excludes current)
- [ ] API handles missing parameters gracefully
- [ ] Component renders loading skeleton initially
- [ ] Component displays products in correct grid layout
- [ ] "See more" link navigates to correct subcategory page
- [ ] Empty state displays appropriate message
- [ ] Responsive layout works on mobile, tablet, desktop
- [ ] Dark mode styling is correct
- [ ] Performance: No unnecessary re-renders

## Estimated Complexity

This is a **low-to-medium complexity** feature that leverages existing components (ProductGrid, ProductCard) and follows established patterns in the codebase.

## Dependencies

- Existing [`ProductGrid`](src/components/products/ProductGrid.tsx) component
- Existing [`ProductCard`](src/components/products/ProductCard.tsx) component
- MongoDB connection via [`productService`](src/lib/mongodb/services/productService.ts)
- Tailwind CSS for responsive styling

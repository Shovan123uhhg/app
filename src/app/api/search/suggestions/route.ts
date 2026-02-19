import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb/connection';
import { getSearchSuggestions } from '@/lib/mongodb/services/productService';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';

    if (!query || query.trim().length < 2) {
      return NextResponse.json({ suggestions: [] });
    }

    const products = await getSearchSuggestions(query.trim());
    
    // Format suggestions for better display
    const suggestions = products.map(product => ({
      id: product._id.toString(),
      name: product.name,
      brand: product.brand,
      category: product.category,
      subcategory: product.subcategory,
      type: 'product'
    }));

    // Add unique category, subcategory, and brand suggestions
    const categorySuggestions = Array.from(new Set(products.map(p => p.category)))
      .filter(category => category.toLowerCase().includes(query.toLowerCase()))
      .map(category => ({
        id: `category-${category}`,
        name: category,
        type: 'category'
      }));

    const subcategorySuggestions = Array.from(new Set(products.map(p => p.subcategory)))
      .filter(subcategory => subcategory.toLowerCase().includes(query.toLowerCase()))
      .map(subcategory => ({
        id: `subcategory-${subcategory}`,
        name: subcategory,
        type: 'subcategory'
      }));

    const brandSuggestions = Array.from(new Set(products.map(p => p.brand)))
      .filter(brand => brand.toLowerCase().includes(query.toLowerCase()))
      .map(brand => ({
        id: `brand-${brand}`,
        name: brand,
        type: 'brand'
      }));

    // Combine and deduplicate suggestions
    const combinedSuggestions = [...suggestions, ...categorySuggestions, ...subcategorySuggestions, ...brandSuggestions];
    const seen = new Set();
    const uniqueSuggestions = [];

    for (const suggestion of combinedSuggestions) {
      const key = `${suggestion.type}:${suggestion.name}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueSuggestions.push(suggestion);
      }
    }

    return NextResponse.json({ suggestions: uniqueSuggestions.slice(0, 8) });
  } catch (error) {
    // Log error server-side only (not exposed to client)
    if (process.env.NODE_ENV === 'development') {
      console.error('Suggestions API error:', error);
    }
    return NextResponse.json({ suggestions: [] }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getRelatedProducts } from '@/lib/mongodb/services/productService';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const subcategory = searchParams.get('subcategory');
  const excludeId = searchParams.get('excludeId');
  const limit = searchParams.get('limit') || '8';

  if (!subcategory || !excludeId) {
    return NextResponse.json(
      { error: 'Missing required parameters: subcategory and excludeId are required' },
      { status: 400 }
    );
  }

  try {
    const products = await getRelatedProducts(
      subcategory,
      excludeId,
      parseInt(limit, 10)
    );
    return NextResponse.json({ products });
  } catch (error) {
    console.error('Error in /api/products/related:', error);
    return NextResponse.json(
      { error: 'Failed to fetch related products' },
      { status: 500 }
    );
  }
}

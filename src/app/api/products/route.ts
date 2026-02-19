import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb/connection';
import {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  getProductsBySubcategory,
  getProductsBySeller,
  searchProducts,
  getCategories,
  getSubcategoriesByCategory,
  getCategoriesWithSubcategories,
  getSubcategoriesWithDetails,
  getSubcategoryDetails
} from '@/lib/mongodb/services/productService';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const category = searchParams.get('category');
    const seller = searchParams.get('seller');
    const search = searchParams.get('search');

    let products;

    if (id) {
      const product = await getProductById(id);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json({ product });
    }

    const subcategory = searchParams.get('subcategory');
    const getCategoriesParam = searchParams.get('getCategories');
    const getSubcategoriesParam = searchParams.get('getSubcategories');

    if (getCategoriesParam) {
      const categories = await getCategories();
      return NextResponse.json({ categories });
    }

    if (getSubcategoriesParam) {
      const subcategories = await getSubcategoriesByCategory(getSubcategoriesParam);
      return NextResponse.json({ subcategories });
    }

    if (searchParams.get('getCategoriesWithSubcategories')) {
      const categoriesWithSubcategories = await getCategoriesWithSubcategories();
      return NextResponse.json({ categoriesWithSubcategories });
    }

    // Get all subcategories with detailed information (product counts, images, icons)
    if (searchParams.get('getSubcategoriesWithDetails')) {
      const category = searchParams.get('category');
      const subcategories = await getSubcategoriesWithDetails(category || undefined);
      return NextResponse.json({ subcategories });
    }

    // Get single subcategory details
    if (searchParams.get('getSubcategoryDetails')) {
      const category = searchParams.get('category');
      const subcategory = searchParams.get('subcategory');
      
      if (!category || !subcategory) {
        return NextResponse.json(
          { error: 'Category and subcategory parameters required' },
          { status: 400 }
        );
      }
      
      const details = await getSubcategoryDetails(category, subcategory);
      return NextResponse.json({ subcategory: details });
    }

    if (category) {
      products = await getProductsByCategory(category);
    } else if (subcategory) {
      products = await getProductsBySubcategory(subcategory);
    } else if (seller) {
      products = await getProductsBySeller(seller);
    } else if (search) {
      products = await searchProducts(search);
    } else {
      products = await getAllProducts();
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

import { connectToDatabase } from '../connection';
import ProductModel, { Product } from '../models/Product';
import { mainCategories } from '@/config/navigation';

// Subcategory detail interface for the new UI
export interface SubcategoryDetail {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  productCount: number;
  image: string;
  icon?: string;
  description?: string;
}

export async function getAllProducts(): Promise<Product[]> {
  try {
    await connectToDatabase();
    const products = await ProductModel.find({ 
      $or: [ { isActive: true }, { isActive: { $exists: false } } ] 
    }).sort({ createdAt: -1 }).exec();
    return products;
  } catch (error) {
    console.error('Error getting all products:', error);
    throw new Error('Failed to fetch products');
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    await connectToDatabase();
    const product = await ProductModel.findById(id).exec();
    return product;
  } catch (error) {
    console.error('Error getting product by id:', error);
    throw new Error('Failed to fetch product');
  }
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  try {
    await connectToDatabase();
    const products = await ProductModel.find({ 
      category, 
      $or: [ { isActive: true }, { isActive: { $exists: false } } ] 
    }).sort({ createdAt: -1 }).exec();
    return products;
  } catch (error) {
    console.error('Error getting products by category:', error);
    throw new Error('Failed to fetch products');
  }
}

export async function getProductsBySubcategory(subcategory: string): Promise<Product[]> {
  try {
    await connectToDatabase();
    const products = await ProductModel.find({ 
      subcategory, 
      $or: [ { isActive: true }, { isActive: { $exists: false } } ] 
    }).sort({ createdAt: -1 }).exec();
    return products;
  } catch (error) {
    console.error('Error getting products by subcategory:', error);
    throw new Error('Failed to fetch products');
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    await connectToDatabase();
    const categories = await ProductModel.distinct('category', {
      $or: [ { isActive: true }, { isActive: { $exists: false } } ]
    });
    return categories;
  } catch (error) {
    console.error('Error getting categories:', error);
    throw new Error('Failed to fetch categories');
  }
}

export async function getSubcategoriesByCategory(category: string): Promise<string[]> {
  try {
    await connectToDatabase();
    const subcategories = await ProductModel.distinct('subcategory', {
      category,
      $or: [ { isActive: true }, { isActive: { $exists: false } } ]
    });
    return subcategories;
  } catch (error) {
    console.error('Error getting subcategories by category:', error);
    throw new Error('Failed to fetch subcategories');
  }
}

export async function getCategoriesWithSubcategories(): Promise<{ 
  category: string; 
  subcategories: string[];
  icon?: string;
}[]> {
  try {
    await connectToDatabase();
    const categories = await getCategories();
    const categoriesWithSubcategories = [];
    
    for (const category of categories) {
      const subcategories = await getSubcategoriesByCategory(category);
      let icon: string | undefined;
      
      // Map category names to icons for consistent display
      switch (category.toLowerCase()) {
        case "men's fashion":
        case "women's fashion":
          icon = "shirt";
          break;
        case "electronics":
        case "sports & outdoors":
          icon = "zap";
          break;
        case "home & living":
          icon = "home";
          break;
        default:
          icon = "shopping-cart";
      }
      
      categoriesWithSubcategories.push({
        category,
        subcategories,
        icon
      });
    }
    
    return categoriesWithSubcategories;
  } catch (error) {
    console.error('Error getting categories with subcategories:', error);
    throw new Error('Failed to fetch categories with subcategories');
  }
}

export async function getProductsBySeller(sellerUid: string): Promise<Product[]> {
  try {
    await connectToDatabase();
    const products = await ProductModel.find({ 
      sellerUid, 
      $or: [ { isActive: true }, { isActive: { $exists: false } } ] 
    }).sort({ createdAt: -1 }).exec();
    return products;
  } catch (error) {
    console.error('Error getting products by seller:', error);
    throw new Error('Failed to fetch products');
  }
}

export async function searchProducts(query: string): Promise<Product[]> {
  try {
    await connectToDatabase();
    console.log('Searching for products with query:', query);
    
    const products = await ProductModel.find({
      $and: [
        {
          $text: { $search: query }
        },
        {
          $or: [ { isActive: true }, { isActive: { $exists: false } } ]
        }
      ]
    })
    .sort({ score: { $meta: 'textScore' }, createdAt: -1 })
    .exec();
    
    console.log('Found products:', products.length);
    if (products.length > 0) {
      console.log('Product details:', products.map(p => ({
        id: p._id,
        name: p.name,
        brand: p.brand,
        category: p.category
      })));
    }
    
    // Convert Mongoose documents to plain JavaScript objects with proper serialization
    // JSON.parse(JSON.stringify()) converts ObjectId to string and Date to ISO string
    const serializedProducts = products.map(product => {
      const plainObj = product.toObject({ flattenMaps: true });
      return JSON.parse(JSON.stringify(plainObj));
    });
    
    return serializedProducts;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error searching products:', error);
    }
    throw new Error('Failed to search products');
  }
}

export async function getSearchSuggestions(query: string): Promise<Product[]> {
  try {
    await connectToDatabase();
    const products = await ProductModel.find({
      $and: [
        {
          $or: [
            { name: { $regex: query, $options: 'i' } },
            { brand: { $regex: query, $options: 'i' } },
            { category: { $regex: query, $options: 'i' } },
            { subcategory: { $regex: query, $options: 'i' } }
          ]
        },
        {
          $or: [ { isActive: true }, { isActive: { $exists: false } } ]
        }
      ]
    })
      .select('name brand category subcategory _id')
      .limit(8)
      .sort({ createdAt: -1 })
      .exec();
    // Convert Mongoose documents to plain JavaScript objects to avoid circular references and stack overflow
    return products.map(product => product.toObject({ flattenMaps: true }));
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error getting search suggestions:', error);
    }
    throw new Error('Failed to get search suggestions');
  }
}

// Get all subcategories with detailed information including product counts and images
export async function getSubcategoriesWithDetails(
  category?: string
): Promise<SubcategoryDetail[]> {
  try {
    await connectToDatabase();
    
    const matchStage: any = {
      $or: [{ isActive: true }, { isActive: { $exists: false } }]
    };
    
    if (category) {
      matchStage.category = { $regex: new RegExp(`^${category}$`, 'i') };
    }
    
    const result = await ProductModel.aggregate([
      { $match: matchStage },
      { $group: {
        _id: { category: "$category", subcategory: "$subcategory" },
        productCount: { $sum: 1 },
        sampleImages: { $first: "$variants.images" }
      }},
      { $sort: { "_id.category": 1, productCount: -1 } }
    ]);
    
    // Map to SubcategoryDetail with icon and image from config
    return result.map(item => {
      const categorySlug = item._id.category.toLowerCase().replace(/\s+/g, '-');
      const subcategorySlug = item._id.subcategory.toLowerCase().replace(/\s+/g, '-');
      
      // Find matching config for icon/image
      const categoryConfig = mainCategories.find(
        cat => cat.name.toLowerCase() === item._id.category.toLowerCase()
      );
      const subcatConfig = categoryConfig?.children?.find(
        sub => sub.name.toLowerCase() === item._id.subcategory.toLowerCase()
      );
      
      // Get icon name from the component
      const iconName = subcatConfig?.icon?.displayName || 
                       subcatConfig?.icon?.name || 
                       categoryConfig?.icon?.displayName || 
                       categoryConfig?.icon?.name || 
                       'ShoppingCart';
      
      return {
        name: item._id.subcategory,
        slug: subcategorySlug,
        category: item._id.category,
        categorySlug,
        productCount: item.productCount,
        image: subcatConfig?.subcategoryImage || 
               (item.sampleImages && item.sampleImages[0] && item.sampleImages[0][0]) || 
               '/placeholder-subcategory.jpg',
        icon: iconName
      };
    });
  } catch (error) {
    console.error('Error getting subcategories with details:', error);
    throw new Error('Failed to fetch subcategory details');
  }
}

// Get single subcategory with full details
export async function getSubcategoryDetails(
  category: string,
  subcategory: string
): Promise<SubcategoryDetail | null> {
  try {
    await connectToDatabase();
    
    const productCount = await ProductModel.countDocuments({
      category: { $regex: new RegExp(`^${category}$`, 'i') },
      subcategory: { $regex: new RegExp(`^${subcategory}$`, 'i') },
      $or: [{ isActive: true }, { isActive: { $exists: false } }]
    });
    
    const sampleProduct = await ProductModel.findOne({
      category: { $regex: new RegExp(`^${category}$`, 'i') },
      subcategory: { $regex: new RegExp(`^${subcategory}$`, 'i') }
    }).select('variants.images').lean();
    
    const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
    const subcategorySlug = subcategory.toLowerCase().replace(/\s+/g, '-');
    
    // Find config
    const categoryConfig = mainCategories.find(
      cat => cat.name.toLowerCase() === category.toLowerCase()
    );
    const subcatConfig = categoryConfig?.children?.find(
      sub => sub.name.toLowerCase() === subcategory.toLowerCase()
    );
    
    // Get icon name
    const iconName = subcatConfig?.icon?.displayName || 
                     subcatConfig?.icon?.name || 
                     categoryConfig?.icon?.displayName || 
                     categoryConfig?.icon?.name || 
                     'ShoppingCart';
    
    // Get image from sample product
    const sampleImages = (sampleProduct as any)?.variants?.[0]?.images;
    
    return {
      name: subcategory,
      slug: subcategorySlug,
      category,
      categorySlug,
      productCount,
      image: subcatConfig?.subcategoryImage || 
             (sampleImages && sampleImages[0]) || 
             '/placeholder-subcategory.jpg',
      icon: iconName
    };
  } catch (error) {
    console.error('Error getting subcategory details:', error);
    return null;
  }
}

// Get related products based on subcategory (excludes current product)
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

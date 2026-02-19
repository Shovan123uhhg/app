import { searchProducts } from '@/lib/mongodb/services/productService';
import ProductList from '@/components/products/ProductList';
import { Product } from '@/lib/mongodb/models/Product';
import { Metadata } from 'next';
import Link from 'next/link';

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q: query } = await searchParams;
  return {
    title: `Search Results for "${query || ''}" | E-Commerce`,
    description: `Search results for "${query || ''}" on our e-commerce platform`,
    openGraph: {
      title: `Search Results for "${query || ''}" | E-Commerce`,
      description: `Search results for "${query || ''}" on our e-commerce platform`,
    },
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query } = await searchParams;
  let products: Product[] = [];
  let error: string | null = null;

  console.log('SearchPage received query:', query);

  if (query) {
    try {
      products = await searchProducts(query);
      console.log('SearchPage received products:', products.length);
      
      // Debug: Test JSON stringification of products
      console.log('Debug: Testing JSON stringification of products');
      try {
        for (let i = 0; i < products.length; i++) {
          console.log(`Debug: Stringifying product ${i}`);
          const productJson = JSON.stringify(products[i]);
          console.log(`Debug: Product ${i} stringified successfully, length: ${productJson.length}`);
        }
        console.log('Debug: All products stringified successfully');
      } catch (stringifyError) {
        console.error('Debug: JSON stringification error:', stringifyError);
        if (stringifyError instanceof Error) {
          if (stringifyError.message.includes('circular')) {
            console.error('Debug: Circular reference detected');
          }
          if (stringifyError.message.includes('stack')) {
            console.error('Debug: Stack overflow detected');
          }
        }
      }
    } catch (err) {
      error = err instanceof Error ? err.message : 'An error occurred';
      console.error('SearchPage error:', err);
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SearchResultsPage',
            'query-input': 'required name=search_term',
            'url': `https://yourdomain.com/search?q=${encodeURIComponent(query || '')}`,
            'potentialAction': {
              '@type': 'SearchAction',
              'target': `https://yourdomain.com/search?q={search_term}`,
              'query-input': 'required name=search_term'
            },
            'mainEntity': {
              '@type': 'ItemList',
              'itemListElement': products.map((product, index) => ({
                '@type': 'ListItem',
                'position': index + 1,
                'item': {
                  '@type': 'Product',
                  'name': product.name,
                  'url': `https://yourdomain.com/product/${product._id}`,
                  'image': product.variants[0]?.images[0],
                  'description': product.description,
                  'brand': product.brand
                }
              }))
            }
          })
        }}
      />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Search Results</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Searching for: <span className="font-semibold">{query}</span> (Found {products.length} results)
        </p>
      </div>

      {error ? (
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link
            href={`/search?q=${encodeURIComponent(query || '')}`}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-hover transition-colors"
          >
            Try Again
          </Link>
        </div>
      ) : products.length > 0 ? (
        <ProductList 
          products={products} 
        />
      ) : query ? (
        <div className="text-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <p className="text-gray-700 dark:text-gray-300">
              No products found for "{query}". Try a different search term.
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <p className="text-gray-700 dark:text-gray-300">
              Please enter a search term to find products.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

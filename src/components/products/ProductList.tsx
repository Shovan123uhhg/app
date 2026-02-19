import ProductCard from './ProductCard';
import { Product } from '@/lib/mongodb/models/Product';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 mb-4">No products found</div>
        <p className="text-sm text-gray-400 dark:text-gray-500">Try searching for something else</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product._id.toString()}
          product={product}
        />
      ))}
    </div>
  );
}

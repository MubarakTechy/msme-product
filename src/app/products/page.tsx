'use client';

import { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { Tag } from 'lucide-react';

export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  if (loading) return <div className="text-center text-brand-pink">Loading...</div>;
  if (error) return <div className="text-center text-brand-pink">Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      {/* Header with gradient text and icon */}
      <div className="flex items-center gap-3 mb-4">
        <Tag className="text-brand-pink w-6 h-6" />
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-400">
          Product Catalog
        </h1>
      </div>
      {/* Underline */}
      <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-orange-400 rounded mb-6"></div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar onSearch={setSearchTerm} />
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

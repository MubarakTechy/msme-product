'use client';

import { Product } from '../types/product';
import Image from 'next/image';
import { useState } from 'react';
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="relative bg-white rounded-2xl overflow-hidden shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      {/* Like Button */}
      <button
        onClick={() => setIsLiked(!isLiked)}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-100 transition"
      >
        <Heart
          className={`w-5 h-5 ${
            isLiked ? 'text-[#ff414e] fill-[#ff414e]' : 'text-gray-400'
          }`}
        />
      </button>

      {/* Premium Badge */}
      <div className="absolute top-3 left-3 bg-[#ff8928] text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
        <Zap className="w-3 h-3" />
        Premium
      </div>

      {/* Product Image */}
      <div className="relative h-56 bg-gray-50 flex items-center justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={160}
          height={160}
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < 4 ? 'text-[#ffde22] fill-[#ffde22]' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">4.8</span>
        </div>

        {/* Title */}
        <h3 className="text-gray-900 font-semibold text-lg line-clamp-2 mb-3">
          {product.title}
        </h3>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-[#ff414e]">
              ${product.price}
            </span>
            <span className="text-sm text-gray-400 line-through">
              ${(product.price * 1.3).toFixed(2)}
            </span>
          </div>
          <span className="bg-[#ff8928] text-white text-xs px-2 py-1 rounded font-semibold">
            -23%
          </span>
        </div>

        {/* Add to Cart */}
        <button className="w-full bg-[#ff414e] hover:bg-[#ff8928] text-white py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

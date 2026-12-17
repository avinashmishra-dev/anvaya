import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../../types/product';
import { formatINR } from '../../utils/formatters';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-[#FAF7F2] border border-[#E2D9CA]/80 hover:border-[#B58E4C]/70 transition-colors duration-300">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden bg-[#F3EDE2]"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 bg-[#FAF7F2]/90 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#4A3728] border border-[#E2D9CA]">
          {product.categoryName}
        </span>
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif text-lg sm:text-xl text-[#1E1C1A] group-hover:text-[#4A3728] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5A524A] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E2D9CA]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
            <span className="text-sm sm:text-base font-medium text-[#1E1C1A]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#5A524A]/70 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#4A3728] group-hover:text-[#1E1C1A] font-medium transition-colors shrink-0"
          >
            <span>View Product</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </article>
  );
}

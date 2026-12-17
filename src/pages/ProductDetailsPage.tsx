import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';
import { formatINR } from '../utils/formatters';
import { ProductGallery } from '../components/products/ProductGallery';
import { BuyNowPanel } from '../components/products/BuyNowPanel';
import { ProductCard } from '../components/products/ProductCard';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7538]">Not Found</p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1E1C1A]">
          We couldn&rsquo;t find that piece.
        </h1>
        <p className="text-sm text-[#5A524A]">
          It may have moved or is no longer part of this demonstration catalogue.
        </p>
        <Button to="/shop" variant="primary" size="md">
          Return to Catalogue
        </Button>
      </div>
    );
  }

  const related = getRelatedProducts(product, 4);

  return (
    <div className="bg-[#FAF7F2]">
      {/* Breadcrumb */}
      <div className="border-b border-[#E2D9CA] bg-[#F3EDE2]/40">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex items-center gap-2 text-xs text-[#5A524A]"
        >
          <Link to="/" className="hover:text-[#1E1C1A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A7538]" strokeWidth={1.5} />
          <Link to="/shop" className="hover:text-[#1E1C1A] transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A7538]" strokeWidth={1.5} />
          <Link
            to={`/shop/${product.categoryId}`}
            className="hover:text-[#1E1C1A] transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A7538]" strokeWidth={1.5} />
          <span className="text-[#1E1C1A] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="py-10 sm:py-14 lg:py-16 border-b border-[#E2D9CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Image Gallery */}
            <div className="lg:col-span-6">
              <ProductGallery images={product.images} productName={product.name} />
            </div>

            {/* Details & Buy Now Experience */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-3 border-b border-[#E2D9CA] pb-6">
                <Link
                  to={`/shop/${product.categoryId}`}
                  className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#9A7538] font-medium hover:text-[#4A3728]"
                >
                  {product.categoryName}
                </Link>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] text-[#1E1C1A]">
                  {product.name}
                </h1>

                <div className="pt-2 flex items-baseline gap-3 tabular-nums">
                  <span className="text-2xl font-medium text-[#1E1C1A]">
                    {formatINR(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-base text-[#5A524A]/70 line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-xs text-[#5A524A] ml-1">(Demonstration Price)</span>
                </div>

                <p className="pt-2 text-sm sm:text-base text-[#5A524A] leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              {/* Buy Now + Inline Expandable Phone Input */}
              <BuyNowPanel
                productId={product.id}
                productName={product.name}
                categoryName={product.categoryName}
              />

              {/* Detailed Description */}
              <div className="pt-2 space-y-3">
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#4A3728] font-medium">
                  About This Piece
                </h2>
                <p className="text-sm sm:text-base text-[#5A524A] leading-relaxed">
                  {product.detailedDescription}
                </p>
                {product.traditionNote && (
                  <p className="font-serif italic text-base text-[#4A3728] pt-1">
                    &ldquo;{product.traditionNote}&rdquo;
                  </p>
                )}
              </div>

              {/* Specifications */}
              <div className="pt-2 space-y-3">
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#4A3728] font-medium">
                  Specifications
                </h2>
                <dl className="divide-y divide-[#E2D9CA] border-y border-[#E2D9CA]">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <dt className="text-[#5A524A]">{spec.label}</dt>
                      <dd className="text-[#1E1C1A] font-medium sm:text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 sm:py-20 bg-[#F3EDE2]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <SectionHeading
            eyebrow="Continue Exploring"
            title="Related Pieces"
            subtitle="Complementary creations from the ANVAYA demonstration collection."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

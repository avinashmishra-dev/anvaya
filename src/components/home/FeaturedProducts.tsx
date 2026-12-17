import { Link } from 'react-router-dom';
import { PRODUCTS } from '../../data/products';
import { SectionHeading } from '../common/SectionHeading';
import { ProductCard } from '../products/ProductCard';

export function FeaturedProducts() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF7F2] border-b border-[#E2D9CA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            eyebrow="Curated Selection"
            title="Featured Pieces"
            subtitle="Signature gemstones, rudraksha, and hand-knotted malas chosen for quiet daily practice."
          />
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.18em] text-[#4A3728] hover:text-[#1E1C1A] border-b border-[#B58E4C] pb-1 self-start sm:self-auto"
          >
            Browse Full Catalogue
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

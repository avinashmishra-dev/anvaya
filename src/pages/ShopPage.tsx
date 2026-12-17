import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryById,
  getProductsByCategory,
} from '../data/products';
import type { CategoryId } from '../types/product';
import { SectionHeading } from '../components/common/SectionHeading';
import { CategoryFilter } from '../components/products/CategoryFilter';
import { ProductCard } from '../components/products/ProductCard';
import { Button } from '../components/common/Button';

export function ShopPage() {
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();

  const activeCategoryInfo = getCategoryById(category);
  const activeCategory: CategoryId | 'all' = activeCategoryInfo ? activeCategoryInfo.id : 'all';

  const filteredProducts = useMemo(
    () => getProductsByCategory(activeCategory),
    [activeCategory]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PRODUCTS.length };
    for (const cat of CATEGORIES) {
      map[cat.id] = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
    }
    return map;
  }, []);

  const handleSelectCategory = (next: CategoryId | 'all') => {
    if (next === 'all') {
      navigate('/shop');
    } else {
      navigate(`/shop/${next}`);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-[70vh]">
      {/* Page Header */}
      <section className="bg-[#F3EDE2]/60 border-b border-[#E2D9CA] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow={activeCategoryInfo ? 'Collection' : 'Catalogue'}
            title={activeCategoryInfo ? activeCategoryInfo.name : 'All Sacred Collections'}
            subtitle={
              activeCategoryInfo
                ? activeCategoryInfo.description
                : 'Explore demonstration pieces across gemstones, rudraksha, spiritual malas, jap malas, bracelets, and ritual accessories.'
            }
          />
        </div>
      </section>

      {/* Filter Bar & Product Grid */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2D9CA] pb-6">
            <CategoryFilter
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onSelect={handleSelectCategory}
              counts={counts}
            />
            <p className="text-xs uppercase tracking-[0.16em] text-[#5A524A] shrink-0">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center space-y-4 border border-[#E2D9CA] bg-[#F3EDE2]/40 p-8">
              <p className="font-serif text-2xl text-[#1E1C1A]">
                No pieces found in this category.
              </p>
              <Button onClick={() => handleSelectCategory('all')} variant="secondary" size="md">
                View All Collections
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

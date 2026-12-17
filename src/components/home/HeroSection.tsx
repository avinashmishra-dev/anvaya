import { ArrowRight } from 'lucide-react';
import { BRAND_MEDIA } from '../../data/products';
import { Button } from '../common/Button';

export function HeroSection() {
  return (
    <section className="relative bg-[#FAF7F2] border-b border-[#E2D9CA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 lg:pr-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9A7538] font-medium">
              Indian Spiritual Lifestyle
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.08] tracking-[-0.01em] text-[#1E1C1A]">
              Discover Meaning.{' '}
              <span className="italic text-[#4A3728] block sm:inline">Embrace Tradition.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed max-w-xl">
              ANVAYA brings together natural gemstones, Himalayan rudraksha, hand-knotted malas,
              and sacred ritual objects — thoughtfully curated for calm, modern Indian living.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button to="/shop" variant="primary" size="lg">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Button>
              <Button to="/our-story" variant="secondary" size="lg">
                Our Philosophy
              </Button>
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#1E1C1A] border border-[#E2D9CA]">
              <img
                src={BRAND_MEDIA.hero}
                alt="Warm earthen diya lamp illuminated in quiet evening ritual"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C1A]/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 flex items-center justify-between text-[#FAF7F2]">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#FAF7F2]/90">
                  Curated Sacred Objects
                </span>
                <span className="font-serif italic text-sm text-[#FAF7F2]/90">
                  Est. India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

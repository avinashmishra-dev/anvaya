import { BRAND_MEDIA } from '../../data/products';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';

export function BrandStorySection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F3EDE2]/50 border-b border-[#E2D9CA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-[#EAE2D3] border border-[#E2D9CA]">
              <img
                src={BRAND_MEDIA.story}
                alt="Natural Indian sandalwood botanicals"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Rooted in Meaning, Designed for Stillness"
            />
            <div className="space-y-4 text-sm sm:text-base text-[#5A524A] leading-relaxed max-w-2xl">
              <p>
                In Sanskrit, <span className="italic font-serif text-lg text-[#1E1C1A]">Anvaya</span>{' '}
                signifies lineage, connection, and harmonious order. We founded ANVAYA to bridge
                the quiet depth of Indian spiritual traditions with a contemporary, unhurried
                sensibility.
              </p>
              <p>
                Every gemstone, rudraksha bead, and hand-knotted mala is selected with respect for
                natural materials and traditional craftsmanship — free from excess, loud claims, or
                visual noise.
              </p>
            </div>
            <div className="pt-2">
              <Button to="/our-story" variant="secondary" size="md">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

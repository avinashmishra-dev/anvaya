import { BRAND_MEDIA } from '../data/products';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export function OurStoryPage() {
  return (
    <div className="bg-[#FAF7F2]">
      <section className="bg-[#F3EDE2]/60 border-b border-[#E2D9CA] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7538] font-medium">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1E1C1A] leading-tight">
            Discover Meaning. <span className="italic text-[#4A3728]">Embrace Tradition.</span>
          </h1>
          <p className="text-base text-[#5A524A] leading-relaxed max-w-2xl mx-auto">
            ANVAYA was envisioned as a calm, contemporary home for Indian spiritual objects —
            honouring ancestral craft without visual noise.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden border border-[#E2D9CA] bg-[#F3EDE2]">
              <img
                src={BRAND_MEDIA.story}
                alt="Natural Indian botanicals and sandalwood"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading eyebrow="Lineage & Craft" title="A Quiet Return to Tradition" />
            <div className="space-y-4 text-sm sm:text-base text-[#5A524A] leading-relaxed">
              <p>
                Across Indian homes, sacred objects have always been more than ornaments — a
                morning diya, a well-worn sandalwood mala, or a carefully chosen gemstone marks
                moments of reflection and gratitude.
              </p>
              <p>
                Our curation focuses on natural textures, honest proportions, and personal
                guidance. Rather than rushing a transaction, ANVAYA invites you to explore each
                piece thoughtfully and connect with our team when something resonates.
              </p>
            </div>
            <div className="pt-2">
              <Button to="/shop" variant="primary" size="md">
                Explore the Collection
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Compass, Feather, Sparkles } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Thoughtful Curation',
    description:
      'Each piece is selected for natural character, balanced proportions, and tactile warmth rather than mass-produced uniformity.',
  },
  {
    icon: Compass,
    title: 'Traditional Inspiration',
    description:
      'Guided by classical Indian spiritual practices — from daily japa meditation to quiet evening lamp rituals.',
  },
  {
    icon: Feather,
    title: 'Personal Guidance',
    description:
      'Choosing a gemstone or mala is deeply personal. Our team connects one-on-one to help you find what resonates.',
  },
];

export function WhyChooseAnvaya() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="The ANVAYA Way"
          title="Why Choose ANVAYA"
          subtitle="A quiet commitment to natural materials, honest presentation, and unhurried service."
          align="center"
          className="mb-12 sm:mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#F3EDE2]/60 border border-[#E2D9CA] p-7 sm:p-8 space-y-4"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-[#B58E4C]/50 bg-[#FAF7F2] text-[#9A7538]">
                  <Icon className="w-5 h-5" strokeWidth={1.4} />
                </div>
                <h3 className="font-serif text-2xl text-[#1E1C1A] font-normal">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5A524A] leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

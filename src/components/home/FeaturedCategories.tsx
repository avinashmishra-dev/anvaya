import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/products';
import { SectionHeading } from '../common/SectionHeading';

export function FeaturedCategories() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F3EDE2]/60 border-b border-[#E2D9CA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            eyebrow="Collections"
            title="Sacred Categories"
            subtitle="Explore pieces rooted in Indian spiritual heritage, crafted from natural earth elements."
          />
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.18em] text-[#4A3728] hover:text-[#1E1C1A] border-b border-[#B58E4C] pb-1 self-start sm:self-auto"
          >
            View All Categories
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop/${category.id}`}
              className="group flex flex-col bg-[#FAF7F2] border border-[#E2D9CA] hover:border-[#B58E4C] transition-colors duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden bg-[#EAE2D3]">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2">
                <span className="font-serif text-base sm:text-lg text-[#1E1C1A] group-hover:text-[#4A3728] transition-colors">
                  {category.shortLabel}
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#9A7538] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

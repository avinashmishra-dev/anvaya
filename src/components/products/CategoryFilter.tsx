import type { CategoryId, CategoryInfo } from '../../types/product';

interface CategoryFilterProps {
  categories: CategoryInfo[];
  activeCategory: CategoryId | 'all';
  onSelect: (category: CategoryId | 'all') => void;
  counts: Record<string, number>;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onSelect,
  counts,
}: CategoryFilterProps) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
      role="tablist"
      aria-label="Product Categories"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeCategory === 'all'}
        onClick={() => onSelect('all')}
        className={`shrink-0 px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors duration-200 cursor-pointer ${
          activeCategory === 'all'
            ? 'bg-[#1E1C1A] text-[#FAF7F2] border-[#1E1C1A]'
            : 'bg-[#FAF7F2] text-[#5A524A] border-[#E2D9CA] hover:border-[#B58E4C] hover:text-[#1E1C1A]'
        }`}
      >
        All ({counts.all ?? 0})
      </button>

      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={`shrink-0 px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#1E1C1A] text-[#FAF7F2] border-[#1E1C1A]'
                : 'bg-[#FAF7F2] text-[#5A524A] border-[#E2D9CA] hover:border-[#B58E4C] hover:text-[#1E1C1A]'
            }`}
          >
            {cat.name} ({counts[cat.id] ?? 0})
          </button>
        );
      })}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7538] font-medium mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] text-[#1E1C1A]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#5A524A] leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}

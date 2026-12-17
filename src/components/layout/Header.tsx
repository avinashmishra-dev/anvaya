import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E2D9CA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex flex-col items-start focus-visible:outline-2 focus-visible:outline-[#B58E4C]"
          aria-label="ANVAYA Home"
        >
          <span className="font-serif text-2xl sm:text-[28px] tracking-[0.22em] text-[#1E1C1A] font-medium leading-none">
            ANVAYA
          </span>
          <span className="text-[9px] tracking-[0.28em] uppercase text-[#9A7538] mt-1">
            Sacred Living
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs uppercase tracking-[0.18em] transition-colors duration-200 py-1 border-b ${
                  isActive
                    ? 'text-[#1E1C1A] border-[#B58E4C] font-medium'
                    : 'text-[#5A524A] border-transparent hover:text-[#1E1C1A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Action */}
        <div className="hidden md:flex items-center">
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.16em] text-[#4A3728] hover:text-[#1E1C1A] border border-[#E2D9CA] hover:border-[#B58E4C] px-4 py-2 transition-colors duration-200"
          >
            Explore Collection
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-[#1E1C1A] hover:text-[#9A7538] transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-t border-[#E2D9CA] animate-anvaya-reveal">
          <nav className="px-6 py-6 flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm uppercase tracking-[0.18em] py-2 border-b border-[#E2D9CA]/60 ${
                    isActive ? 'text-[#1E1C1A] font-medium' : 'text-[#5A524A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/shop"
              className="mt-2 inline-flex items-center justify-center bg-[#1E1C1A] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] py-3.5 px-5"
            >
              Explore Collection
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

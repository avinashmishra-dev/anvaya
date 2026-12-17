import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1E1C1A] text-[#EAE2D3] border-t border-[#4A3728]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <span className="font-serif text-2xl tracking-[0.22em] text-[#FAF7F2] font-medium">
                ANVAYA
              </span>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B58E4C] mt-1">
                Discover Meaning. Embrace Tradition.
              </p>
            </div>
            <p className="text-sm text-[#EAE2D3]/75 leading-relaxed max-w-sm">
              A contemporary Indian spiritual lifestyle house celebrating quiet ritual, natural
              materials, and timeless craftsmanship.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#B58E4C] font-medium">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE2D3]/80">
              <li>
                <Link to="/" className="hover:text-[#FAF7F2] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#FAF7F2] transition-colors">
                  All Collections
                </Link>
              </li>
              <li>
                <Link to="/shop/energy-stone" className="hover:text-[#FAF7F2] transition-colors">
                  Energy Stone &amp; Rudraksh
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#FAF7F2] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#B58E4C] font-medium">
              Concierge &amp; Studio
            </h3>
            <ul className="space-y-3 text-sm text-[#EAE2D3]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B58E4C] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Jaipur &amp; New Delhi Studio (By Appointment)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B58E4C] shrink-0" strokeWidth={1.5} />
                <span>+91 98000 00000 (Placeholder)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B58E4C] shrink-0" strokeWidth={1.5} />
                <span>care@anvaya.example</span>
              </li>
            </ul>
          </div>

          {/* Policies & Social Placeholders */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#B58E4C] font-medium">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE2D3]/80">
              <li>
                <Link to="/our-story" className="hover:text-[#FAF7F2] transition-colors">
                  Care &amp; Curation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Privacy &amp; Terms
                </Link>
              </li>
              <li className="pt-2 text-xs uppercase tracking-[0.16em] text-[#EAE2D3]/55">
                Instagram &bull; Pinterest
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#EAE2D3]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE2D3]/60">
          <p>&copy; {new Date().getFullYear()} ANVAYA. All rights reserved. Demonstration Prototype.</p>
          <p>Crafted in India &bull; Frontend UI/UX Preview</p>
        </div>
      </div>
    </footer>
  );
}

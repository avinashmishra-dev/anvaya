import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export function ContactPage() {
  return (
    <div className="bg-[#FAF7F2]">
      <section className="bg-[#F3EDE2]/60 border-b border-[#E2D9CA] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7538] font-medium">
            Contact &amp; Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1E1C1A]">
            We Are Here to Guide You
          </h1>
          <p className="text-base text-[#5A524A] leading-relaxed max-w-xl mx-auto">
            For personal guidance on any gemstone, rudraksha, or mala, select a piece in our
            catalogue and share your mobile number via Buy Now.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#F3EDE2]/50 border border-[#E2D9CA] p-7 sm:p-8 space-y-6">
            <SectionHeading eyebrow="Studio Details" title="ANVAYA Concierge" />
            <ul className="space-y-4 text-sm text-[#5A524A]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9A7538] shrink-0 mt-1" strokeWidth={1.5} />
                <span>Jaipur &amp; New Delhi Studio (Placeholder Address)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#9A7538] shrink-0" strokeWidth={1.5} />
                <span>+91 98000 00000 (Placeholder)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#9A7538] shrink-0" strokeWidth={1.5} />
                <span>care@anvaya.example</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#9A7538] shrink-0" strokeWidth={1.5} />
                <span>Monday – Saturday, 10:00 AM – 7:00 PM IST</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#FAF7F2] border border-[#E2D9CA] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7538] font-medium">
                Product Inquiries
              </p>
              <h2 className="font-serif text-3xl text-[#1E1C1A] font-normal">
                Looking for a specific piece?
              </h2>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                Browse our demonstration catalogue, open any product, and click{' '}
                <strong className="font-medium text-[#1E1C1A]">Buy Now</strong> to experience the
                inline consultation request flow.
              </p>
            </div>
            <div>
              <Button to="/shop" variant="primary" size="md">
                Browse Catalogue
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

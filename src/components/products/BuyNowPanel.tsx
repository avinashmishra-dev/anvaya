import { useState, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { COUNTRY_CODES, validatePhoneNumber } from '../../utils/validation';
import { Button } from '../common/Button';

interface BuyNowPanelProps {
  productId: string;
  productName: string;
  categoryName: string;
}

export function BuyNowPanel({ productId, productName, categoryName }: BuyNowPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedNumber, setSubmittedNumber] = useState<string | null>(null);

  // Reset inline flow when navigating to a different product
  useEffect(() => {
    setIsExpanded(false);
    setCountryCode('+91');
    setMobileNumber('');
    setError(null);
    setSubmittedNumber(null);
  }, [productId]);

  const handlePhoneChange = (value: string) => {
    const cleaned = value.replace(/[^\d\s-]/g, '');
    setMobileNumber(cleaned);
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validatePhoneNumber(mobileNumber, countryCode);
    if (!result.isValid) {
      setError(result.error ?? 'Please enter a valid mobile number.');
      return;
    }

    // Frontend-only prototype state: no network request or order creation
    setError(null);
    setSubmittedNumber(`${countryCode} ${result.sanitized}`);
  };

  return (
    <div className="space-y-4">
      {/* Primary Buy Now Trigger */}
      {!submittedNumber && (
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="w-full sm:w-auto min-w-[220px]"
          >
            <span>{isExpanded ? 'Hide Request Form' : 'Buy Now'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Button>
        </div>
      )}

      {/* Inline Expandable Phone Number Experience */}
      {isExpanded && !submittedNumber && (
        <section
          aria-label="Product inquiry form"
          className="animate-anvaya-reveal bg-[#F3EDE2] border border-[#E2D9CA] p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#9A7538]">
              <Phone className="w-4 h-4" strokeWidth={1.6} />
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                Personal Assistance
              </span>
            </div>
            <h3 className="font-serif text-2xl text-[#1E1C1A] font-normal">
              Interested in this product?
            </h3>
            <p className="text-sm text-[#5A524A] leading-relaxed">
              Share your mobile number and our team will help you with the next steps.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="sm:w-36 shrink-0">
                <label htmlFor="country-code" className="sr-only">
                  Country code
                </label>
                <select
                  id="country-code"
                  value={countryCode}
                  onChange={(e) => {
                    setCountryCode(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full h-12 px-3 bg-[#FAF7F2] border border-[#E2D9CA] text-sm text-[#1E1C1A] focus:outline-none focus:border-[#B58E4C] transition-colors"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1">
                <label htmlFor="mobile-number" className="sr-only">
                  Mobile number
                </label>
                <input
                  id="mobile-number"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="Enter your mobile number"
                  value={mobileNumber}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'mobile-error' : undefined}
                  className={`w-full h-12 px-4 bg-[#FAF7F2] border text-sm text-[#1E1C1A] placeholder:text-[#5A524A]/60 focus:outline-none transition-colors tabular-nums ${
                    error
                      ? 'border-[#9B3B3B] focus:border-[#9B3B3B]'
                      : 'border-[#E2D9CA] focus:border-[#B58E4C]'
                  }`}
                />
              </div>
            </div>

            {error && (
              <p id="mobile-error" role="alert" className="text-xs text-[#9B3B3B]">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto">
                Submit Request
              </Button>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5A524A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9A7538]" strokeWidth={1.6} />
                Frontend prototype preview &bull; No data is transmitted
              </span>
            </div>
          </form>
        </section>
      )}

      {/* Elegant Inline Success State */}
      {submittedNumber && (
        <section
          aria-live="polite"
          className="animate-anvaya-reveal bg-[#F3EDE2] border border-[#B58E4C]/50 p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#9A7538] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7538] font-medium">
                Inquiry Preview Confirmed
              </p>
              <h3 className="font-serif text-2xl text-[#1E1C1A] font-normal">
                Thank you for your interest in ANVAYA. Our team will connect with you soon.
              </h3>
            </div>
          </div>

          <div className="bg-[#FAF7F2] border border-[#E2D9CA] p-4 text-sm space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#5A524A]">Selected Piece</span>
              <span className="font-medium text-[#1E1C1A]">{productName}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#5A524A]">Collection</span>
              <span className="text-[#1E1C1A]">{categoryName}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#5A524A]">Entered Number</span>
              <span className="text-[#1E1C1A] tabular-nums">{submittedNumber}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button to="/shop" variant="primary" size="md">
              Continue Browsing
            </Button>
            <Link
              to="/"
              className="text-xs uppercase tracking-[0.16em] text-[#4A3728] hover:text-[#1E1C1A] underline underline-offset-4"
            >
              Return Home
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

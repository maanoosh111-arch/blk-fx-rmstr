import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FEATURED_IMAGES } from '../data/products';
import { ProductImage } from './ProductImage';

const STORAGE_KEY = 'black_fox_newsletter_email';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setSubscribedEmail(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(cleaned);
    setEmail('');
    try {
      window.localStorage.setItem(STORAGE_KEY, cleaned);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="newsletter"
      aria-label="Newsletter signup"
      className="relative w-full overflow-hidden bg-[#F2A922] px-6 py-28 text-[#1D1A16] sm:px-10 sm:py-36"
    >
      {/* Decorative flanking cutouts matching Foxaya's Newsletter framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-4 hidden w-[210px] -rotate-12 lg:block xl:left-12 xl:w-[250px]"
      >
        <ProductImage
          src={FEATURED_IMAGES.blackCoffee}
          alt=""
          loading="lazy"
          className="h-auto w-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.22)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-10 hidden w-[210px] rotate-12 lg:block xl:right-12 xl:w-[245px]"
      >
        <ProductImage
          src={FEATURED_IMAGES.brownieMilkshake}
          alt=""
          loading="lazy"
          className="h-auto w-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.22)]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[640px] text-center">
        <p className="text-xs font-semibold tracking-[0.06em] text-[#1D1A16]/75 sm:text-sm">
          Newsletter
        </p>

        <h2
          className="font-display-optical mt-3 text-balance font-extrabold leading-[0.96] tracking-[-0.04em] text-[#1D1A16]"
          style={{ fontSize: 'clamp(2.35rem, 5vw, 4.25rem)' }}
        >
          Be first to taste new drops.
        </h2>

        <p className="mx-auto mt-5 max-w-[440px] text-base font-medium leading-relaxed text-[#1D1A16]/80 sm:text-lg">
          One short note a month. New seasonal pours, fresh pastry batches and counter events.
        </p>

        {subscribedEmail ? (
          <div className="mx-auto mt-9 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full bg-[#1D1A16] px-6 py-3.5 text-sm font-semibold text-[#FBF5EA]">
            <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>You&apos;re on the list ({subscribedEmail}).</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-9 flex max-w-[480px] flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:bg-[#FBF5EA] sm:p-1.5"
          >
            <label htmlFor="bf-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="bf-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="you@example.com"
              className="h-12 w-full rounded-full bg-[#FBF5EA] px-5 text-sm font-medium text-[#1D1A16] placeholder:text-[#1D1A16]/45 focus:outline-2 focus:outline-[#1D1A16] sm:h-11 sm:bg-transparent sm:focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1D1A16] px-6 text-sm font-semibold text-[#FBF5EA] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#312C25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A16] sm:h-11"
            >
              <span>Sign me up</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </form>
        )}

        {error && (
          <p role="alert" className="mt-3 text-xs font-semibold text-[#5E1424]">
            {error}
          </p>
        )}

        <p className="mt-5 text-xs font-medium text-[#1D1A16]/70">
          No spam. Unsubscribe any time.
        </p>
      </div>
    </section>
  );
}

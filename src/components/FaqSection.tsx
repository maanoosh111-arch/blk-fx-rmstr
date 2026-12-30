import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { FEATURED_IMAGES } from '../data/products';
import { ProductImage } from './ProductImage';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="w-full bg-[#FBF5EA] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 lg:grid-cols-[40%_60%] lg:gap-16">
        {/* Left Sticky Column */}
        <div className="flex flex-col justify-between lg:sticky lg:top-28 lg:self-start">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#1D1A16]/60 sm:text-sm">
              FAQ
            </p>
            <h2
              className="font-display-optical mt-2 text-balance font-extrabold leading-[0.96] tracking-[-0.04em] text-[#1D1A16]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
            >
              Good questions.
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#1D1A16]/70">
              Anything else? Stop by the bar or drop us a note and our team replies directly.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mt-10 hidden w-[170px] rotate-6 lg:block"
          >
            <ProductImage
              src={FEATURED_IMAGES.mixCoffee}
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain drop-shadow-[0_22px_28px_rgba(29,26,22,0.18)]"
            />
          </div>
        </div>

        {/* Right Hairline-Divided Accordion */}
        <div className="border-t border-[#1D1A16]/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#1D1A16]/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A16]"
                >
                  <span className="font-display text-lg font-bold leading-snug text-[#1D1A16] sm:text-xl">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D1A16] text-[#FBF5EA] transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="animate-bf-fade pb-6 pr-12 text-base leading-relaxed text-[#1D1A16]/75"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WHY_SLIDES } from '../data/content';
import { ProductImage } from './ProductImage';

export function WhySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const userPausedRef = useRef(false);
  const slideCount = WHY_SLIDES.length;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      if (userPausedRef.current) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top < vh * 0.7 && rect.bottom > vh * 0.3) {
        setIndex((prev) => (prev + 1) % slideCount);
      }
    }, 5200);

    return () => window.clearInterval(timer);
  }, [slideCount]);

  const go = (next: number) => {
    userPausedRef.current = true;
    setIndex(((next % slideCount) + slideCount) % slideCount);
  };

  const slide = WHY_SLIDES[index];

  return (
    <section
      id="why"
      ref={sectionRef}
      aria-label="Why Black Fox"
      className="relative grid min-h-[700px] w-full grid-cols-1 overflow-hidden bg-[#FBF5EA] lg:h-[92vh] lg:min-h-[720px] lg:grid-cols-[44%_56%]"
    >
      {/* Left solid color panel with oversized tilted product cutout */}
      <div
        className="relative flex min-h-[380px] items-center justify-center overflow-hidden p-8 transition-colors duration-500 ease-out sm:min-h-[460px] lg:h-full lg:p-12"
        style={{ backgroundColor: slide.ground }}
      >
        <div
          key={slide.id}
          className="animate-bf-up relative h-[290px] w-[240px] sm:h-[360px] sm:w-[300px] lg:h-[74%] lg:max-h-[580px] lg:w-[78%]"
        >
          <ProductImage
            src={slide.productImage}
            alt={slide.productAlt}
            className="h-full w-full -rotate-6 object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.28)]"
          />
        </div>
      </div>

      {/* Right warm cream editorial copy */}
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-12">
        <p className="tabular-nums text-xs font-semibold tracking-[0.06em] text-[#1D1A16]/65 sm:text-sm">
          Why Black Fox
          <span aria-hidden="true" className="mx-2 opacity-50">
            ·
          </span>
          {String(index + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
        </p>

        <div key={`stat-${slide.id}`} className="animate-bf-up mt-5">
          <div
            className="font-display-optical font-extrabold leading-[0.86] tracking-[-0.06em] text-[#1D1A16]"
            style={{ fontSize: 'clamp(4.25rem, 11vw, 9.5rem)' }}
          >
            {slide.value}
          </div>
          <h2
            className="font-display mt-2 text-balance font-extrabold leading-[0.95] tracking-[-0.04em] text-[#1D1A16]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.4rem)' }}
          >
            {slide.label}
          </h2>
        </div>

        <div
          key={`instead-${slide.id}`}
          className="animate-bf-up mt-6 flex flex-wrap items-center gap-2.5 text-sm sm:text-base"
          style={{ animationDelay: '60ms' }}
        >
          <span className="font-medium text-[#1D1A16]/60">instead of</span>
          <span className="font-semibold text-[#1D1A16] line-through decoration-2">
            {slide.instead}
          </span>
        </div>

        <p
          key={`line-${slide.id}`}
          className="animate-bf-up mt-5 max-w-[440px] text-base font-medium leading-relaxed text-[#1D1A16]/80 sm:text-lg"
          style={{ animationDelay: '110ms' }}
        >
          {slide.line}
        </p>

        <div className="mt-9 flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous highlight"
            onClick={() => go(index - 1)}
            className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#1D1A16] bg-transparent text-[#1D1A16] transition-transform duration-150 hover:scale-105 hover:bg-[#1D1A16] hover:text-[#FBF5EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A16]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            aria-label="Next highlight"
            onClick={() => go(index + 1)}
            className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#1D1A16] bg-transparent text-[#1D1A16] transition-transform duration-150 hover:scale-105 hover:bg-[#1D1A16] hover:text-[#FBF5EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A16]"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
          </button>

          <div className="ml-3 flex items-center gap-2" role="tablist" aria-label="Highlights">
            {WHY_SLIDES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}: ${item.label}`}
                onClick={() => go(i)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                  i === index ? 'w-7 bg-[#1D1A16]' : 'w-2 bg-[#1D1A16]/25 hover:bg-[#1D1A16]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

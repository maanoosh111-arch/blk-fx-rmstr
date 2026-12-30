import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';

interface HeroShowcaseProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

interface ExpandingCircle {
  id: number;
  color: string;
  originX: number;
  originY: number;
  diameter: number;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const mod = (n: number, m: number) => ((n % m) + m) % m;

export function HeroShowcase({
  products,
  onAddToCart,
  onSelectProduct,
}: HeroShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const wipeTimerRef = useRef<number | null>(null);
  const wipeCounterRef = useRef(0);

  const count = products.length;
  const [size, setSize] = useState({ w: 1440, h: 900 });
  const [, setTick] = useState(0);

  // Explicit state for base background color + expanding circle wipe beneath product
  const [baseGround, setBaseGround] = useState<string>(products[0]?.ground ?? '#C9421E');
  const [activeProductId, setActiveProductId] = useState<string>(products[0]?.id ?? '');
  const [activeCircle, setActiveCircle] = useState<ExpandingCircle | null>(null);
  const lastColorTargetRef = useRef<string>(products[0]?.id ?? '');
  const activeCircleColorRef = useRef<string | null>(null);

  const animRef = useRef({
    s: 0,
    orbit: 0,
    from: 0,
    to: 0,
    t0: 0,
    dur: 820,
    userInteracted: false,
    lastAuto: 0,
    initialized: false,
  });

  // Sync initial color if products load asynchronously
  useEffect(() => {
    if (products.length > 0 && !activeProductId) {
      setBaseGround(products[0].ground);
      setActiveProductId(products[0].id);
      lastColorTargetRef.current = products[0].id;
    }
  }, [products, activeProductId]);

  // Measure hero stage for exact circle expansion origin & fan geometry
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      setSize((prev) =>
        prev.w === el.offsetWidth && prev.h === el.offsetHeight
          ? prev
          : { w: el.offsetWidth || 1440, h: el.offsetHeight || 900 }
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  // Trigger a fresh expanding circle wave from directly beneath the active product
  const triggerCircleWipe = useCallback(
    (product: Product, originX: number, originY: number, stageW: number, stageH: number) => {
      if (lastColorTargetRef.current === product.id) return;
      lastColorTargetRef.current = product.id;

      // Promote any in-progress circle color cleanly before launching the new expansion
      if (activeCircleColorRef.current) {
        setBaseGround(activeCircleColorRef.current);
      }

      if (wipeTimerRef.current) {
        window.clearTimeout(wipeTimerRef.current);
      }

      const maxDx = Math.max(originX, stageW - originX);
      const maxDy = Math.max(originY, stageH - originY);
      const diameter = Math.hypot(maxDx, maxDy) * 2.15;
      const id = ++wipeCounterRef.current;

      activeCircleColorRef.current = product.ground;
      setActiveProductId(product.id);
      setActiveCircle({
        id,
        color: product.ground,
        originX,
        originY,
        diameter,
      });

      wipeTimerRef.current = window.setTimeout(() => {
        setBaseGround(product.ground);
        activeCircleColorRef.current = null;
        setActiveCircle((curr) => (curr && curr.id === id ? null : curr));
        wipeTimerRef.current = null;
      }, 860);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (wipeTimerRef.current) window.clearTimeout(wipeTimerRef.current);
    };
  }, []);

  // Geometry helpers (kept consistent across event handlers and render)
  const { w, h } = size;
  const isDesktop = w / h >= 1.05 && w >= 860;
  const padX = Math.max(isDesktop ? 32 : 20, w * 0.045);
  const navClearance = isDesktop ? 84 : 74;
  const centerX = w / 2;
  const centerY = isDesktop ? h * 0.43 : h * 0.37;
  const heroItemH = isDesktop ? Math.min(h * 0.5, w * 0.31, 440) : Math.min(h * 0.34, w * 0.6);
  const orbitSpacing = isDesktop ? Math.min(w * 0.25, heroItemH * 1.05) : w * 0.44;
  const spotItemH = isDesktop ? Math.min(h * 0.66, w * 0.39) : Math.min(h * 0.36, w * 0.72);
  const spotX = isDesktop ? w * 0.68 : w * 0.5;
  const spotY = isDesktop ? h * 0.52 : h * 0.33;

  // Exact origin for the small circle directly beneath the active product
  const carouselCircleOriginX = centerX;
  const carouselCircleOriginY = centerY + heroItemH * 0.51;
  const spotCircleOriginX = spotX;
  const spotCircleOriginY = spotY + spotItemH * 0.49;

  // Main animation loop for smooth orbit slide & scroll-driven spotlight morphing
  useEffect(() => {
    if (count === 0) return;
    const state = animRef.current;
    let rafId = 0;

    const getScrollProgress = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const vh = window.innerHeight || 800;
      const rect = track.getBoundingClientRect();
      return clamp(-rect.top / vh, 0, Math.max(0, (rect.height - vh) / vh));
    };

    const loop = (now: number) => {
      if (!state.initialized) {
        state.initialized = true;
        state.lastAuto = now;
        state.t0 = now - state.dur;
      }

      const targetS = getScrollProgress();
      const nextS =
        Math.abs(targetS - state.s) < 0.0005 ? targetS : lerp(state.s, targetS, 0.16);

      const orbitT = clamp((now - state.t0) / state.dur);
      const nextOrbit = lerp(state.from, state.to, easeOutQuint(orbitT));

      // Auto-advance every 4 seconds while user is at the top hero carousel
      if (
        !state.userInteracted &&
        nextS < 0.05 &&
        now - state.lastAuto > 4000 &&
        now - state.t0 > state.dur
      ) {
        state.lastAuto = now;
        state.from = nextOrbit;
        state.to = Math.round(nextOrbit) + 1;
        state.t0 = now;

        const targetIdx = mod(Math.round(state.to), count);
        triggerCircleWipe(
          products[targetIdx],
          carouselCircleOriginX,
          carouselCircleOriginY,
          w,
          h
        );
      }

      if (Math.abs(nextS - state.s) > 0.0001 || Math.abs(nextOrbit - state.orbit) > 0.0001) {
        state.s = nextS;
        state.orbit = nextOrbit;
        setTick((t) => (t + 1) % 1_000_000);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [count, products, triggerCircleWipe, carouselCircleOriginX, carouselCircleOriginY, w, h]);

  const stepOrbit = useCallback(
    (delta: number) => {
      const state = animRef.current;
      const now = performance.now();
      state.userInteracted = true;
      state.from = state.orbit;
      state.to = Math.round(state.to) + delta;
      state.t0 = now;
      state.lastAuto = now;

      const targetIdx = mod(Math.round(state.to), count);
      triggerCircleWipe(
        products[targetIdx],
        carouselCircleOriginX,
        carouselCircleOriginY,
        w,
        h
      );
      setTick((t) => (t + 1) % 1_000_000);
    },
    [count, products, triggerCircleWipe, carouselCircleOriginX, carouselCircleOriginY, w, h]
  );

  const jumpToSpotlight = useCallback((relativeIdx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const vh = window.innerHeight || 800;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (0.9 + relativeIdx * 0.72 + 0.08) * vh,
      behavior: 'smooth',
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || animRef.current.s > 0.2) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      stepOrbit(dx < 0 ? 1 : -1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (animRef.current.s > 0.2) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') stepOrbit(1);
      if (e.key === 'ArrowLeft') stepOrbit(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepOrbit]);

  const state = animRef.current;
  const s = state.s;
  const orbit = state.orbit;

  const morphProgress = clamp((s - 0.12) / 0.76);
  const morph = easeInOutCubic(morphProgress);
  const snappedOrbit = lerp(orbit, Math.round(orbit), clamp(morphProgress * 3));
  const baseIdx = mod(Math.round(orbit), count);
  const ordered = products.slice(baseIdx).concat(products.slice(0, baseIdx));

  const perSlideScroll = 0.72;
  const spotlightCursor = clamp((s - 0.88) / perSlideScroll, 0, count - 0.0001);
  const spotIdx = Math.min(count - 1, Math.floor(spotlightCursor));
  const spotFrac = spotlightCursor - spotIdx;
  const wipeT = spotIdx < count - 1 ? easeInOutCubic(clamp((spotFrac - 0.68) / 0.32)) : 0;
  const inSpotlight = morphProgress >= 1;

  // Determine the active product & trigger expanding circle in spotlight scroll mode too
  const targetDisplayIndex = inSpotlight
    ? wipeT < 0.5
      ? spotIdx
      : Math.min(count - 1, spotIdx + 1)
    : mod(Math.round(state.to), count);
  const activeProduct = inSpotlight
    ? ordered[targetDisplayIndex]
    : products[mod(Math.round(state.to), count)];
  const activeInk = activeProduct?.ink ?? '#FFF6EA';

  useEffect(() => {
    if (!inSpotlight || !activeProduct) return;
    triggerCircleWipe(activeProduct, spotCircleOriginX, spotCircleOriginY, w, h);
  }, [inSpotlight, activeProduct, spotCircleOriginX, spotCircleOriginY, w, h, triggerCircleWipe]);

  if (count === 0 || !activeProduct) return null;

  const carouselOpacity = clamp(1 - morphProgress * 2.6);
  const spotlightTextOpacity = clamp((morphProgress - 0.55) / 0.45);
  const totalTrackVh = 100 + 88 + count * Math.round(perSlideScroll * 100);

  const circleOriginY = inSpotlight ? spotCircleOriginY : carouselCircleOriginY;

  return (
    <div
      id="top"
      ref={trackRef}
      style={{ height: `${totalTrackVh}vh` }}
      className="relative w-full"
    >
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="sticky top-0 h-[100svh] min-h-[640px] w-full overflow-hidden select-none"
        style={{ backgroundColor: baseGround }}
      >
        {/* Expanding circle wipe emerging directly from beneath the active product */}
        {activeCircle && (
          <div
            key={activeCircle.id}
            aria-hidden="true"
            className="animate-bf-circle-expand pointer-events-none absolute rounded-full will-change-transform"
            style={{
              left: activeCircle.originX,
              top: activeCircle.originY,
              width: activeCircle.diameter,
              height: activeCircle.diameter,
              backgroundColor: activeCircle.color,
              zIndex: 1,
            }}
          />
        )}

        {/* Subtle ambient radial glow over the background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 2,
            background:
              'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 58%)',
          }}
        />

        {/* Synced breathing floor shadow directly beneath the active floating product */}
        <div
          aria-hidden="true"
          className="animate-bf-shadow pointer-events-none absolute rounded-full bg-black/50 blur-xl"
          style={{
            zIndex: 3,
            left: inSpotlight ? spotX : centerX,
            top: circleOriginY - 4,
            width: inSpotlight ? spotItemH * 0.44 : heroItemH * 0.42,
            height: 22,
          }}
        />

        {/* Floating product cutout stage (shared between orbit carousel & spotlight modes) */}
        <div className="pointer-events-none absolute inset-0" style={{ zIndex: 10 }}>
          {inSpotlight ? (
            <>
              <div
                className="pointer-events-none absolute will-change-transform"
                style={{
                  left: spotX,
                  top: spotY - wipeT * h * 0.9,
                  height: spotItemH,
                  width: spotItemH * 0.78,
                  transform: `translate(-50%, -50%) rotate(${-5 - wipeT * 10}deg)`,
                  zIndex: 8,
                  filter: `drop-shadow(0 ${spotItemH * 0.05}px ${spotItemH * 0.06}px rgba(0,0,0,0.28))`,
                }}
              >
                <div className="animate-bf-float h-full w-full">
                  <ProductImage
                    src={ordered[spotIdx].imageUrl}
                    fallbackSrc={ordered[spotIdx].fallbackImageUrl}
                    alt={ordered[spotIdx].name}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {wipeT > 0.01 && spotIdx + 1 < count && (
                <div
                  className="pointer-events-none absolute will-change-transform"
                  style={{
                    left: spotX,
                    top: spotY + (1 - wipeT) * h * 0.9,
                    height: spotItemH,
                    width: spotItemH * 0.78,
                    transform: `translate(-50%, -50%) rotate(${-5 + (1 - wipeT) * 10}deg)`,
                    zIndex: 9,
                    filter: `drop-shadow(0 ${spotItemH * 0.05}px ${spotItemH * 0.06}px rgba(0,0,0,0.28))`,
                  }}
                >
                  <div className="animate-bf-float h-full w-full">
                    <ProductImage
                      src={ordered[spotIdx + 1].imageUrl}
                      fallbackSrc={ordered[spotIdx + 1].fallbackImageUrl}
                      alt={ordered[spotIdx + 1].name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            products.map((item, idx) => {
              const rawOffset = mod(idx - snappedOrbit + count / 2, count) - count / 2;
              const absOff = Math.abs(rawOffset);
              const dir = rawOffset < 0 ? -1 : 1;
              const scaleFactor =
                absOff <= 1 ? 1 - 0.34 * absOff : Math.max(0.32, 0.66 - 0.14 * (absOff - 1));
              let x =
                centerX +
                dir * orbitSpacing * (absOff <= 1 ? absOff : 1 + (absOff - 1) * 0.78);
              let y = centerY - heroItemH * 0.06 * Math.min(absOff, 2);
              let itemH = heroItemH * scaleFactor;
              let rotateDeg = clamp(rawOffset * 8, -18, 18) - 3 * clamp(1 - absOff);
              const visibility = clamp((2.6 - absOff) / 0.55);
              const isCenter = absOff < 0.45;
              const centerWeight = clamp(1 - absOff);

              if (morphProgress > 0) {
                const moveWeight = morph * centerWeight;
                x = lerp(x, spotX, moveWeight) + dir * (1 - centerWeight) * morph * w * 0.65;
                y = lerp(y, spotY, moveWeight);
                itemH = lerp(itemH, spotItemH, moveWeight);
                rotateDeg = lerp(rotateDeg, -5, moveWeight);
              }

              if (visibility <= 0.005) return null;

              const canClickSide = morphProgress < 0.1 && absOff > 0.25 && absOff < 1.6;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  onClick={() => {
                    if (canClickSide) {
                      stepOrbit(dir);
                    } else if (morphProgress < 0.1 && absOff <= 0.25) {
                      onSelectProduct(item);
                    }
                  }}
                  style={{
                    left: x,
                    top: y,
                    height: itemH,
                    width: itemH * 0.78,
                    transform: `translate(-50%, -50%) rotate(${rotateDeg}deg)`,
                    zIndex: 20 - Math.round(absOff * 4),
                    opacity: visibility,
                    filter: `drop-shadow(0 ${itemH * 0.05}px ${itemH * 0.06}px rgba(0,0,0,0.28))`,
                  }}
                  className="pointer-events-auto absolute cursor-pointer border-0 bg-transparent p-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <div
                    className={
                      isCenter ? 'animate-bf-float h-full w-full' : 'animate-bf-float-side h-full w-full'
                    }
                    style={{ animationDelay: `${-(idx * 0.7)}s` }}
                  >
                    <ProductImage
                      src={item.imageUrl}
                      fallbackSrc={item.fallbackImageUrl}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* STAGE 0: Carousel UI Overlay */}
        {carouselOpacity > 0.01 && (
          <div
            className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7 sm:pb-10"
            style={{
              zIndex: 20,
              opacity: carouselOpacity,
              paddingTop: navClearance,
              paddingLeft: padX,
              paddingRight: padX,
              color: activeInk,
            }}
          >
            {/* Quiet top tagline */}
            <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 pt-2">
              <p className="text-xs font-medium tracking-[0.02em] opacity-90 transition-colors duration-500 sm:text-sm">
                The perfect coffee. All day.
              </p>
              <p className="tabular-nums text-xs font-semibold opacity-90 transition-colors duration-500 sm:text-sm">
                {String(targetDisplayIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </p>
            </div>

            {/* Bottom headline, controls, description, and CTA */}
            <div className="mx-auto w-full max-w-[1280px]">
              <div className="flex flex-col items-center gap-3.5 text-center">
                {/* Keyed sliding display title & metadata for unmistakable product switch motion */}
                <div
                  key={`hero-title-${activeProduct.id}`}
                  className="animate-bf-up flex flex-col items-center gap-2.5 text-center"
                >
                  <h1
                    className="font-display-optical text-balance text-center font-extrabold leading-[0.92] tracking-[-0.045em] transition-colors duration-500"
                    style={{
                      fontSize: 'clamp(2.4rem, 6vw, 5rem)',
                    }}
                  >
                    {activeProduct.name.toLowerCase()}
                  </h1>

                  <p className="max-w-xl text-sm font-medium opacity-90 transition-colors duration-500 sm:text-base">
                    <span>{activeProduct.category}</span>
                    <span aria-hidden="true" className="mx-2 opacity-60">
                      ·
                    </span>
                    <span>{activeProduct.description}</span>
                    <span aria-hidden="true" className="mx-2 opacity-60">
                      ·
                    </span>
                    <span className="tabular-nums font-semibold">
                      {formatPrice(activeProduct.price)}
                    </span>
                  </p>
                </div>

                {/* Primary Controls Row */}
                <div className="pointer-events-auto mt-1 flex items-center justify-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    aria-label="Previous item"
                    onClick={() => stepOrbit(-1)}
                    style={{ borderColor: activeInk, color: activeInk }}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 bg-transparent transition-[transform,color,border-color] duration-300 ease-out hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-12 sm:w-12"
                  >
                    <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onAddToCart(activeProduct)}
                    style={{
                      backgroundColor: activeInk,
                      color: activeProduct.ground,
                    }}
                    className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold transition-[transform,background-color,color] duration-500 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-12 sm:px-7"
                  >
                    <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    <span>Add to order</span>
                  </button>

                  <a
                    href="#range"
                    style={{ borderColor: activeInk, color: activeInk }}
                    className="hidden h-12 shrink-0 items-center whitespace-nowrap rounded-full border-2 px-6 text-sm font-semibold transition-[opacity,color,border-color] duration-300 ease-out hover:opacity-80 sm:inline-flex"
                  >
                    See full menu
                  </a>

                  <button
                    type="button"
                    aria-label="Next item"
                    onClick={() => stepOrbit(1)}
                    style={{ borderColor: activeInk, color: activeInk }}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 bg-transparent transition-[transform,color,border-color] duration-300 ease-out hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-12 sm:w-12"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
                  </button>
                </div>

                {/* Quiet scroll hint */}
                <p className="pt-0.5 text-xs font-medium opacity-75">
                  Scroll to explore every pour and pastry
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STAGES 1..6: Scroll-Driven Split Spotlight Overlay */}
        {spotlightTextOpacity > 0.01 && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              zIndex: 20,
              opacity: spotlightTextOpacity,
              paddingLeft: padX,
              paddingRight: padX,
              color: activeInk,
            }}
          >
            <div className="mx-auto flex h-full max-w-[1280px] flex-col justify-end pb-12 sm:pb-16 lg:flex-row lg:items-center lg:justify-between lg:pb-0">
              {/* Left Editorial Copy */}
              <div className="pointer-events-auto max-w-[540px] lg:pt-14">
                <p className="mb-3 tabular-nums text-xs font-semibold tracking-[0.04em] opacity-85 transition-colors duration-500 sm:text-sm">
                  {activeProduct.category}
                  <span aria-hidden="true" className="mx-2 opacity-60">
                    ·
                  </span>
                  {String(targetDisplayIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </p>

                <div key={`spot-copy-${activeProduct.id}`} className="animate-bf-up">
                  <h2
                    className="font-display-optical text-balance font-extrabold leading-[0.94] tracking-[-0.045em] transition-colors duration-500"
                    style={{
                      fontSize: isDesktop
                        ? 'clamp(2.75rem, 5vw, 4.75rem)'
                        : 'clamp(2.1rem, 8vw, 3.1rem)',
                    }}
                  >
                    {activeProduct.name}
                  </h2>

                  <p className="mt-4 text-base font-semibold opacity-95 transition-colors duration-500 sm:text-lg">
                    {activeProduct.description}
                  </p>

                  <p className="mt-2 max-w-md text-sm leading-relaxed opacity-85 transition-colors duration-500 sm:text-base">
                    {activeProduct.note}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <span className="font-display tabular-nums text-3xl font-extrabold tracking-[-0.03em] transition-colors duration-500 sm:text-4xl">
                      {formatPrice(activeProduct.price)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onAddToCart(activeProduct)}
                    style={{
                      backgroundColor: activeInk,
                      color: activeProduct.ground,
                    }}
                    className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold transition-[transform,background-color,color] duration-500 ease-out hover:scale-[1.03]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                    <span>Add to order</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeProduct)}
                    style={{ borderColor: activeInk, color: activeInk }}
                    className="inline-flex h-12 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border-2 bg-transparent px-6 text-sm font-semibold transition-[opacity,color,border-color] duration-300 ease-out hover:opacity-80"
                  >
                    Details
                  </button>
                </div>
              </div>

              {/* Right Quick-Jump Step Index (Desktop) */}
              <div className="pointer-events-auto hidden flex-col items-end gap-2.5 lg:flex">
                {ordered.map((item, idx) => {
                  const active = idx === targetDisplayIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToSpotlight(idx)}
                      aria-label={`Jump to ${item.name}`}
                      style={{
                        color: activeInk,
                        opacity: active ? 1 : 0.48,
                      }}
                      className="flex cursor-pointer items-center gap-2.5 text-right text-xs font-semibold transition-opacity hover:opacity-100"
                    >
                      <span className="whitespace-nowrap">{item.name}</span>
                      <span
                        className="tabular-nums font-mono"
                        style={{ textDecoration: active ? 'underline' : 'none' }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

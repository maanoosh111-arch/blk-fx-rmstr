import { useMemo, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';

interface MenuRangeSectionProps {
  products: Product[];
  isRefreshing: boolean;
  syncMessage: string | null;
  onRefresh: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

type CategoryFilter = 'All' | ProductCategory;

const FILTER_OPTIONS: CategoryFilter[] = ['All', 'Hot', 'Cold', 'Desserts'];

export function MenuRangeSection({
  products,
  isRefreshing,
  syncMessage,
  onRefresh,
  onSelectProduct,
  onAddToCart,
}: MenuRangeSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visibleProducts = useMemo(() => {
    if (filter === 'All') return products;
    return products.filter((p) => p.category === filter);
  }, [products, filter]);

  return (
    <section
      id="range"
      aria-label="The menu"
      className="w-full bg-[#FBF5EA] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-[#1D1A16]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#1D1A16]/60 sm:text-sm">
              The menu
            </p>
            <h2
              className="font-display-optical mt-2 text-balance font-extrabold leading-[0.96] tracking-[-0.04em] text-[#1D1A16]"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 4rem)' }}
            >
              {products.length} {products.length === 1 ? 'pour' : 'items'}, one bar.
            </h2>
            <p className="mt-3 max-w-lg text-base text-[#1D1A16]/70">
              Hot coffee, cold blends, and freshly glazed desserts. Pick a colour.
            </p>
          </div>

          {/* Interactive Category Filter Controls + Quiet Sheet Sync */}
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:items-end lg:flex-col">
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="inline-flex items-center gap-1 rounded-full bg-[#1D1A16]/8 p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option;
                const count =
                  option === 'All'
                    ? products.length
                    : products.filter((p) => p.category === option).length;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option)}
                    className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                      active
                        ? 'bg-[#1D1A16] text-[#FBF5EA]'
                        : 'text-[#1D1A16]/70 hover:text-[#1D1A16]'
                    }`}
                  >
                    <span>{option}</span>
                    <span className="tabular-nums opacity-65">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#1D1A16]/55">
              {syncMessage && <span>{syncMessage}</span>}
              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#1D1A16]/70 underline-offset-4 transition-colors hover:text-[#1D1A16] hover:underline disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                  strokeWidth={2}
                />
                <span>{isRefreshing ? 'Syncing sheet...' : 'Refresh menu'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Vibrant Color-Block Product Grid (identical field order & aspect ratio) */}
        {visibleProducts.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-[#1D1A16]/12 bg-white/60 px-6 py-20 text-center">
            <p className="font-display text-2xl font-bold text-[#1D1A16]">
              No items in {filter} yet
            </p>
            <p className="mt-2 text-sm text-[#1D1A16]/65">
              Add a row in the {filter} sheet tab or switch back to All.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-full bg-[#1D1A16] px-5 text-sm font-semibold text-[#FBF5EA]"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                style={{ backgroundColor: product.ground, color: product.ink }}
                className="group relative flex h-[470px] flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-transform duration-200 ease-out hover:-translate-y-1 sm:h-[490px]"
              >
                {/* Quiet unboxed top metadata row */}
                <div className="flex items-center justify-between gap-3 text-xs font-semibold opacity-90">
                  <span>{product.category}</span>
                  <span className="tabular-nums text-sm font-bold">
                    {formatPrice(product.price)}
                  </span>
                </div>

                {/* Centered Product Cutout */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`View details for ${product.name}`}
                  className="relative mx-auto my-2 flex h-[245px] w-full max-w-[230px] cursor-pointer items-center justify-center border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <ProductImage
                    src={product.imageUrl}
                    fallbackSrc={product.fallbackImageUrl}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full -rotate-6 object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:scale-105 group-hover:rotate-0"
                  />
                </button>

                {/* Bottom Product Title, Description, and Action */}
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0 text-left">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="cursor-pointer border-0 bg-transparent p-0 text-left"
                    >
                      <h3 className="font-display text-2xl font-extrabold leading-[1.02] tracking-[-0.03em] hover:underline hover:underline-offset-4">
                        {product.name}
                      </h3>
                    </button>
                    <p className="mt-1.5 line-clamp-2 text-sm font-medium opacity-88">
                      {product.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Add ${product.name} to order`}
                    onClick={() => onAddToCart(product)}
                    style={{
                      backgroundColor: product.ink,
                      color: product.ground,
                    }}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-108 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <Plus className="h-5 w-5" strokeWidth={2.5} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

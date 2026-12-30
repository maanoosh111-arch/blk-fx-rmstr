import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAdd }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="animate-bf-fade fixed inset-0 z-50 flex items-center justify-center bg-[#1D1A16]/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-bf-modal relative grid w-full max-w-[860px] grid-cols-1 overflow-hidden rounded-[28px] bg-[#FBF5EA] shadow-[0_32px_80px_rgba(0,0,0,0.28)] md:grid-cols-[46%_54%]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FBF5EA]/90 text-[#1D1A16] shadow-sm transition-colors hover:bg-[#1D1A16] hover:text-[#FBF5EA]"
        >
          <X className="h-4 w-4" strokeWidth={2.2} />
        </button>

        {/* Left Color Product Stage */}
        <div
          style={{ backgroundColor: product.ground }}
          className="flex min-h-[280px] items-center justify-center p-8 md:min-h-[440px]"
        >
          <ProductImage
            src={product.imageUrl}
            fallbackSrc={product.fallbackImageUrl}
            alt={product.name}
            className="h-[240px] w-full max-w-[260px] -rotate-6 object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.28)] md:h-[330px]"
          />
        </div>

        {/* Right Purchase Details */}
        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#1D1A16]/60">
              {product.category}
              <span aria-hidden="true" className="mx-2 opacity-45">
                ·
              </span>
              {product.tagline}
            </p>

            <h2
              id="product-modal-title"
              className="font-display mt-2 text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#1D1A16] sm:text-4xl"
            >
              {product.name}
            </h2>

            <p className="mt-4 font-display tabular-nums text-2xl font-extrabold text-[#1D1A16]">
              {formatPrice(product.price)}
            </p>

            <div className="mt-6 border-t border-[#1D1A16]/12 pt-5">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#1D1A16]/55">
                What&apos;s inside
              </p>
              <p className="mt-1.5 text-base font-semibold text-[#1D1A16]">
                {product.description}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1D1A16]/70">
                {product.note}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-full border border-[#1D1A16]/20 px-1.5">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1D1A16] hover:bg-[#1D1A16]/8"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center tabular-nums text-sm font-bold text-[#1D1A16]">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1D1A16] hover:bg-[#1D1A16]/8"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAdd(product, qty);
                onClose();
              }}
              className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#1D1A16] px-6 text-sm font-semibold text-[#FBF5EA] transition-colors hover:bg-[#312C25]"
            >
              Add · {formatPrice(product.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

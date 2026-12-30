import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, OrderRecord } from '../types';
import { formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const ORDERS_STORAGE_KEY = 'black_fox_orders';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'done'>('bag');
  const [fulfillment, setFulfillment] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'done' && items.length > 0) {
      setStep('bag');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setFormError('Please add your name and phone number.');
      return;
    }
    setFormError(null);

    const record: OrderRecord = {
      orderNumber: `BF-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      fulfillment,
      notes: notes.trim(),
      items: items.map((i) => ({
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price,
      })),
      total: subtotal,
      createdAt: new Date().toISOString(),
    };

    try {
      const prevRaw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      const prev: OrderRecord[] = prevRaw ? JSON.parse(prevRaw) : [];
      window.localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify([record, ...prev].slice(0, 15))
      );
    } catch {
      // Ignore storage failures
    }

    setConfirmedOrder(record);
    onClearCart();
    setCustomerName('');
    setPhone('');
    setNotes('');
    setStep('done');
  };

  const resetAndClose = () => {
    if (step === 'done') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your order"
      className="animate-bf-fade fixed inset-0 z-50 flex justify-end bg-[#1D1A16]/55 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="animate-bf-drawer flex h-full w-full max-w-[440px] flex-col bg-[#FBF5EA] text-[#1D1A16] shadow-[0_0_60px_rgba(0,0,0,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1D1A16]/12 px-6 py-5">
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em]">
            {step === 'done' ? 'Order confirmed' : step === 'checkout' ? 'Checkout' : 'Your order'}
          </h2>
          <button
            type="button"
            aria-label="Close order drawer"
            onClick={resetAndClose}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1D1A16]/15 hover:bg-[#1D1A16] hover:text-[#FBF5EA]"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' && confirmedOrder ? (
            <div className="py-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1D1A16] text-[#FBF5EA]">
                <Check className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <h3 className="font-display mt-5 text-2xl font-extrabold tracking-[-0.03em]">
                Order #{confirmedOrder.orderNumber} received
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1D1A16]/75">
                Thanks, {confirmedOrder.customerName}. Your {confirmedOrder.fulfillment.toLowerCase()} order is being prepared fresh at Black Fox.
              </p>

              <div className="mt-6 border-t border-[#1D1A16]/12 pt-4">
                <ul className="space-y-2.5 text-sm">
                  {confirmedOrder.items.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between">
                      <span>
                        <span className="tabular-nums font-semibold">{item.quantity}×</span>{' '}
                        {item.name}
                      </span>
                      <span className="tabular-nums font-semibold">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between border-t border-[#1D1A16]/12 pt-4 font-display text-lg font-extrabold">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-[#1D1A16]/30" strokeWidth={1.6} />
              <p className="font-display mt-4 text-xl font-bold text-[#1D1A16]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-[260px] text-sm text-[#1D1A16]/65">
                Add hot coffee, cold blends, or cinnamon desserts from the menu to start your order.
              </p>
              <a
                href="#range"
                onClick={resetAndClose}
                className="mt-6 inline-flex h-11 items-center rounded-full bg-[#1D1A16] px-6 text-sm font-semibold text-[#FBF5EA]"
              >
                Browse menu
              </a>
            </div>
          ) : step === 'checkout' ? (
            <form id="bf-checkout-form" onSubmit={handlePlaceOrder} className="space-y-5">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.04em] text-[#1D1A16]/60">
                  Fulfillment
                </p>
                <div className="grid grid-cols-2 gap-2 rounded-full bg-[#1D1A16]/8 p-1">
                  {(['Pickup', 'Delivery'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFulfillment(mode)}
                      className={`h-10 cursor-pointer rounded-full text-sm font-semibold transition-colors ${
                        fulfillment === mode
                          ? 'bg-[#1D1A16] text-[#FBF5EA]'
                          : 'text-[#1D1A16]/70 hover:text-[#1D1A16]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="bf-order-name"
                  className="mb-1.5 block text-xs font-semibold text-[#1D1A16]/75"
                >
                  Full name
                </label>
                <input
                  id="bf-order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="h-11 w-full rounded-xl border border-[#1D1A16]/18 bg-white px-4 text-sm text-[#1D1A16] focus:border-[#1D1A16] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="bf-order-phone"
                  className="mb-1.5 block text-xs font-semibold text-[#1D1A16]/75"
                >
                  Phone number
                </label>
                <input
                  id="bf-order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01X XXXX XXXX"
                  className="h-11 w-full rounded-xl border border-[#1D1A16]/18 bg-white px-4 text-sm text-[#1D1A16] focus:border-[#1D1A16] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="bf-order-notes"
                  className="mb-1.5 block text-xs font-semibold text-[#1D1A16]/75"
                >
                  {fulfillment === 'Delivery' ? 'Address & notes' : 'Preparation notes'}
                </label>
                <textarea
                  id="bf-order-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    fulfillment === 'Delivery'
                      ? 'Street, building, apartment, or extra sauce notes'
                      : 'Extra hot, less sweet, etc.'
                  }
                  className="w-full rounded-xl border border-[#1D1A16]/18 bg-white px-4 py-3 text-sm text-[#1D1A16] focus:border-[#1D1A16] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-[#B3261E]">
                  {formError}
                </p>
              )}
            </form>
          ) : (
            <ul className="divide-y divide-[#1D1A16]/12">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div
                    style={{ backgroundColor: product.ground }}
                    className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl p-2"
                  >
                    <ProductImage
                      src={product.imageUrl}
                      fallbackSrc={product.fallbackImageUrl}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-base font-bold text-[#1D1A16]">
                          {product.name}
                        </h3>
                        <p className="truncate text-xs text-[#1D1A16]/60">
                          {product.category} · {formatPrice(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => onRemoveItem(product.id)}
                        className="cursor-pointer p-1 text-[#1D1A16]/45 hover:text-[#B3261E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex h-8 items-center rounded-full border border-[#1D1A16]/18 px-1">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.name} quantity`}
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-[#1D1A16]/10"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center tabular-nums text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.name} quantity`}
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-[#1D1A16]/10"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="tabular-nums text-sm font-bold text-[#1D1A16]">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {step === 'done' ? (
          <div className="border-t border-[#1D1A16]/12 px-6 py-5">
            <button
              type="button"
              onClick={resetAndClose}
              className="h-12 w-full cursor-pointer rounded-full bg-[#1D1A16] text-sm font-semibold text-[#FBF5EA] hover:bg-[#312C25]"
            >
              Done
            </button>
          </div>
        ) : (
          items.length > 0 && (
            <div className="space-y-4 border-t border-[#1D1A16]/12 px-6 py-5">
              <div className="flex items-center justify-between text-base">
                <span className="font-medium text-[#1D1A16]/75">Subtotal</span>
                <span className="font-display tabular-nums text-xl font-extrabold text-[#1D1A16]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {step === 'checkout' ? (
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    className="h-12 shrink-0 cursor-pointer rounded-full border border-[#1D1A16]/25 px-5 text-sm font-semibold text-[#1D1A16] hover:bg-[#1D1A16]/5"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    form="bf-checkout-form"
                    className="h-12 flex-1 cursor-pointer rounded-full bg-[#1D1A16] text-sm font-semibold text-[#FBF5EA] hover:bg-[#312C25]"
                  >
                    Confirm order
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="h-12 w-full cursor-pointer rounded-full bg-[#1D1A16] text-sm font-semibold text-[#FBF5EA] hover:bg-[#312C25]"
                >
                  Proceed to checkout
                </button>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}

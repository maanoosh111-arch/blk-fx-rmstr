import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#range' },
  { label: 'Why Black Fox', href: '#why' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Newsletter', href: '#newsletter' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 rounded-full border border-[#1D1A16]/10 bg-[#FBF5EA]/95 px-5 shadow-[0_8px_30px_rgba(29,26,22,0.08)] backdrop-blur-md sm:h-16 sm:pl-7 sm:pr-2.5">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-xl font-extrabold tracking-[-0.04em] text-[#1D1A16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1A16] sm:text-2xl"
        >
          black fox
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-[#1D1A16]/75 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#1D1A16] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1A16]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#1D1A16] px-4 text-xs font-semibold text-[#FBF5EA] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#312C25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A16] sm:h-11 sm:px-5 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span className="tabular-nums">
              {cartCount > 0 ? `Order (${cartCount})` : 'Order now'}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1D1A16]/15 text-[#1D1A16] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto animate-bf-fade mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-3xl border border-[#1D1A16]/10 bg-[#FBF5EA] p-4 shadow-[0_16px_40px_rgba(29,26,22,0.14)] md:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#1D1A16]/10 px-2 py-2.5 font-display text-lg font-semibold text-[#1D1A16] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartItem, Product } from './types';
import { fetchProductsFromSpreadsheet, INITIAL_PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { WhySection } from './components/WhySection';
import { StatementSection } from './components/StatementSection';
import { MenuRangeSection } from './components/MenuRangeSection';
import { FaqSection } from './components/FaqSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';

const CART_STORAGE_KEY = 'black_fox_cart_v1';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed: { id: string; quantity: number }[] = JSON.parse(saved);
      return parsed
        .map((entry) => {
          const product = INITIAL_PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const compact = cart.map((c) => ({ id: c.product.id, quantity: c.quantity }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const syncSpreadsheet = useCallback(async (manual = false) => {
    setIsRefreshing(true);
    try {
      const fresh = await fetchProductsFromSpreadsheet();
      setProducts(fresh);
      if (manual) {
        setSyncMessage(`Updated · ${fresh.length} items`);
        window.setTimeout(() => setSyncMessage(null), 3500);
      }
    } catch {
      if (manual) {
        setSyncMessage('Using saved menu snapshot');
        window.setTimeout(() => setSyncMessage(null), 4000);
      }
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  // Sync live updates from the Google Sheet on initial mount
  useEffect(() => {
    void syncSpreadsheet(false);
  }, [syncSpreadsheet]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { product, quantity }];
      });
      showToast(`Added ${product.name} to your order`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FBF5EA] text-[#1D1A16]">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroShowcase
          products={products}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onSelectProduct={setSelectedProduct}
        />
        <WhySection />
        <StatementSection />
        <MenuRangeSection
          products={products}
          isRefreshing={isRefreshing}
          syncMessage={syncMessage}
          onRefresh={() => void syncSpreadsheet(true)}
          onSelectProduct={setSelectedProduct}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />
        <FaqSection />
        <NewsletterSection />
      </main>

      <Footer onOpenCart={() => setCartOpen(true)} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-bf-modal fixed bottom-6 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#1D1A16] px-5 py-3 text-sm font-semibold text-[#FBF5EA] shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
        >
          <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

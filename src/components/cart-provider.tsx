"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { formatPrice, type ProductView } from "@/lib/catalog";

export type CartItem = {
  slug: string;
  name: string;
  pricePaise: number;
  currency: string;
  image: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (product: ProductView) => void;
  removeItem: (slug: string) => void;
  openCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("boom-brush-cart");
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("boom-brush-cart", JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      addItem(product) {
        setItems((current) => {
          const existing = current.find((item) => item.slug === product.slug);
          if (existing) {
            return current.map((item) =>
              item.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item
            );
          }
          return [
            ...current,
            {
              slug: product.slug,
              name: product.name,
              pricePaise: product.pricePaise,
              currency: product.currency,
              image: product.images[0],
              quantity: 1
            }
          ];
        });
        setIsOpen(true);
      },
      removeItem(slug) {
        setItems((current) => current.filter((item) => item.slug !== slug));
      },
      openCart() {
        setIsOpen(true);
      }
    }),
    [items]
  );

  const total = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);

  async function checkout() {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items })
    });
    const payload = (await response.json()) as { url?: string; error?: string };
    if (payload.url) window.location.href = payload.url;
    if (payload.error) alert(payload.error);
  }

  return (
    <CartContext.Provider value={value}>
      {children}
      <div className={`cart-drawer ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <button className="cart-backdrop" aria-label="Close cart" onClick={() => setIsOpen(false)} />
        <aside className="cart-panel" aria-label="Shopping cart">
          <div className="section-header" style={{ marginBottom: 8 }}>
            <h2 style={{ fontSize: 34 }}>Cart</h2>
            <button className="icon-button" onClick={() => setIsOpen(false)} aria-label="Close cart">
              <X size={20} />
            </button>
          </div>
          {items.length === 0 ? (
            <p style={{ color: "var(--muted)" }}>Your cart is quiet for now.</p>
          ) : (
            items.map((item) => (
              <div className="cart-row" key={item.slug}>
                <img src={item.image} alt="" />
                <div>
                  <div>{item.name}</div>
                  <div className="product-price">Qty {item.quantity}</div>
                  <button className="icon-button" onClick={() => value.removeItem(item.slug)}>
                    Remove
                  </button>
                </div>
                <div>{formatPrice(item.pricePaise * item.quantity, item.currency)}</div>
              </div>
            ))
          )}
          <div className="cart-footer">
            <div className="section-header" style={{ marginBottom: 4 }}>
              <strong>Total</strong>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button className="button" style={{ width: "100%" }} disabled={!items.length} onClick={checkout}>
              <ShoppingBag size={17} />
              Checkout
            </button>
          </div>
        </aside>
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

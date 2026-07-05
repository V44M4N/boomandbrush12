"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";

export function CartButton() {
  const { items, openCart } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button className="icon-button" onClick={openCart} aria-label="Open cart">
      <ShoppingBag size={21} />
      {count > 0 ? <span style={{ marginLeft: 4 }}>{count}</span> : null}
    </button>
  );
}

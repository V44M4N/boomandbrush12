"use client";

import { ShoppingBag } from "lucide-react";
import { type ProductView } from "@/lib/catalog";
import { useCart } from "./cart-provider";

export function AddToCart({ product }: { product: ProductView }) {
  const { addItem } = useCart();

  return (
    <button className="button" onClick={() => addItem(product)} disabled={product.stock < 1}>
      <ShoppingBag size={17} />
      {product.stock < 1 ? "Sold out" : "Add to cart"}
    </button>
  );
}

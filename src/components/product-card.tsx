import Link from "next/link";
import { formatPrice, type ProductView } from "@/lib/catalog";

export function ProductCard({ product }: { product: ProductView }) {
  return (
    <Link className="product-card" href={`/product/${product.slug}`}>
      <div className="product-media">
        <img src={product.images[0]} alt={product.name} />
      </div>
      <div className="product-info">
        <span className="product-title">{product.name}</span>
        <span className="product-price">{formatPrice(product.pricePaise, product.currency)}</span>
      </div>
    </Link>
  );
}

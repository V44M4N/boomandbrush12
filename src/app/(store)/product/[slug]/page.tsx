import { notFound } from "next/navigation";
import Link from "next/link";
import { AddToCart } from "@/components/add-to-cart";
import { formatPrice, getProduct } from "@/lib/catalog";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <section className="product-detail">
      <div className="product-media">
        <img src={product.images[0]} alt={product.name} />
      </div>
      <div className="product-panel">
        <Link className="product-price" href={`/category/${product.categorySlug}`}>
          {product.categoryName}
        </Link>
        <h1>{product.name}</h1>
        <div className="product-price" style={{ fontSize: 18 }}>
          {formatPrice(product.pricePaise, product.currency)}
        </div>
        <p>{product.description}</p>
        <div className="stock-line">{product.stock > 0 ? `${product.stock} available` : "Sold out"}</div>
        <AddToCart product={product} />
      </div>
    </section>
  );
}

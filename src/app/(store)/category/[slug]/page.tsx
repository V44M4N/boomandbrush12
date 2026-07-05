import { notFound } from "next/navigation";
import { getCategory, getProductsByCategory, getShowcases } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [category, products, showcases] = await Promise.all([
    getCategory(slug),
    getProductsByCategory(slug),
    getShowcases()
  ]);
  if (!category) notFound();

  return (
    <>
      <section className="hero" style={{ minHeight: "52vh" }}>
        <div className="hero-copy">
          <p className="eyebrow">Collection</p>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
        <div className="hero-art">
          {category.heroImage ? <img src={category.heroImage} alt={category.name} /> : null}
        </div>
      </section>

      {slug === "commission-work" ? (
        <section className="section">
          <div className="section-header">
            <h2>Poster showcase</h2>
            <p>Flexible placeholders for client posters, campaigns, and custom commission galleries.</p>
          </div>
          <div className="showcase-grid">
            {showcases.map((showcase) => (
              <article className="showcase-card" key={showcase.id}>
                {showcase.imageUrl ? <img src={showcase.imageUrl} alt={showcase.title} /> : null}
                <h3>{showcase.title}</h3>
                <p>{showcase.description}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="section-header">
          <h2>{category.name}</h2>
          <p>{products.length} pieces available</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.slug} />
          ))}
        </div>
      </section>
    </>
  );
}

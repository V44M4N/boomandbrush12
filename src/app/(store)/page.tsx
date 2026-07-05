import Link from "next/link";
import { getCategories, getProducts, getSiteSettings } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export default async function HomePage() {
  const [categories, products, settings] = await Promise.all([getCategories(), getProducts(), getSiteSettings()]);
  const featured = products.filter((product) => product.featured).slice(0, 8);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{settings.heroEyebrow}</p>
          <h1>{settings.heroTitle}</h1>
          <p>{settings.heroBody}</p>
          <Link className="button" href="#shop">
            {settings.heroCta}
          </Link>
        </div>
        <div className="hero-art">
          <img src={settings.heroImage || categories[0]?.heroImage || products[0]?.images[0]} alt={`${settings.brandName} artwork`} />
        </div>
      </section>

      <section className="section" id="shop">
        <div className="section-header">
          <h2>{settings.categoriesHeading}</h2>
          <p>{settings.categoriesBody}</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" href={`/category/${category.slug}`} key={category.slug}>
              {category.heroImage ? <img src={category.heroImage} alt={category.name} /> : null}
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{settings.featuredHeading}</h2>
          <p>{settings.featuredBody}</p>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard product={product} key={product.slug} />
          ))}
        </div>
      </section>
    </>
  );
}

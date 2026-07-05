"use client";

import { FormEvent, useEffect, useState } from "react";
import { ImagePlus, Layers, PackagePlus, Save, Settings } from "lucide-react";
import { formatPrice, type SiteSettings } from "@/lib/catalog";

type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  heroImage: string | null;
  sortOrder: number;
};
type AdminProduct = {
  id: string;
  name: string;
  slug: string;
  pricePaise: number;
  stock: number;
  active: boolean;
  featured: boolean;
  images: string[];
  category: AdminCategory;
};
type Showcase = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  sortOrder: number;
  active: boolean;
};

export function AdminDashboard({
  initialProducts,
  categories,
  initialShowcases,
  initialSettings
}: {
  initialProducts: AdminProduct[];
  categories: AdminCategory[];
  initialShowcases: Showcase[];
  initialSettings: SiteSettings;
}) {
  const [products, setProducts] = useState(initialProducts);
  const [showcases, setShowcases] = useState(initialShowcases);
  const [categoryList, setCategoryList] = useState(categories);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState("");
  const selectedCategory = categoryList.find((category) => category.slug === selectedCategorySlug);

  useEffect(() => {
    setProducts(initialProducts);
    setShowcases(initialShowcases);
    setCategoryList(categories);
  }, [initialProducts, initialShowcases, categories]);

  async function uploadImage(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const payload = (await response.json()) as { url?: string; error?: string };
    if (payload.url) setUploadedUrl(payload.url);
    if (payload.error) alert(payload.error);
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      description: String(formData.get("description")),
      pricePaise: Number(formData.get("pricePaise")),
      stock: Number(formData.get("stock")),
      categorySlug: String(formData.get("categorySlug")),
      featured: formData.get("featured") === "on",
      active: true,
      images: [String(formData.get("imageUrl"))]
    };
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return alert("Could not save product.");
    window.location.reload();
  }

  async function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(
      Object.keys(initialSettings).map((key) => [key, String(formData.get(key) ?? "")])
    );
    const response = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return alert("Could not save site settings.");
    window.location.reload();
  }

  async function saveCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      description: String(formData.get("description")),
      heroImage: String(formData.get("heroImage") || "") || null,
      sortOrder: Number(formData.get("sortOrder"))
    };
    const response = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return alert("Could not save category.");
    window.location.reload();
  }

  async function saveShowcase(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      id: String(formData.get("id") || ""),
      title: String(formData.get("title")),
      description: String(formData.get("description")),
      imageUrl: String(formData.get("imageUrl") || "") || null,
      sortOrder: Number(formData.get("sortOrder")),
      active: true
    };
    const response = await fetch("/api/admin/commission", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return alert("Could not save showcase.");
    window.location.reload();
  }

  return (
    <div className="admin-grid">
      <div className="form-grid">
        <section className="admin-card form-grid">
          <h2>Global site settings</h2>
          <form className="form-grid" onSubmit={saveSettings}>
            <div className="field">
              <label>Brand name</label>
              <input name="brandName" defaultValue={initialSettings.brandName} required />
            </div>
            <div className="field">
              <label>Browser title</label>
              <input name="metaTitle" defaultValue={initialSettings.metaTitle} required />
            </div>
            <div className="field">
              <label>Meta description</label>
              <textarea name="metaDescription" rows={3} defaultValue={initialSettings.metaDescription} required />
            </div>
            <div className="field">
              <label>Announcement bar</label>
              <input name="announcementText" defaultValue={initialSettings.announcementText} required />
            </div>
            <div className="field">
              <label>Homepage eyebrow</label>
              <input name="heroEyebrow" defaultValue={initialSettings.heroEyebrow} required />
            </div>
            <div className="field">
              <label>Homepage headline</label>
              <textarea name="heroTitle" rows={2} defaultValue={initialSettings.heroTitle} required />
            </div>
            <div className="field">
              <label>Homepage intro text</label>
              <textarea name="heroBody" rows={4} defaultValue={initialSettings.heroBody} required />
            </div>
            <div className="field">
              <label>Hero image URL</label>
              <input key={`hero-${uploadedUrl}`} name="heroImage" defaultValue={uploadedUrl || initialSettings.heroImage} required />
            </div>
            <div className="field">
              <label>Hero button text</label>
              <input name="heroCta" defaultValue={initialSettings.heroCta} required />
            </div>
            <div className="field">
              <label>Categories heading</label>
              <input name="categoriesHeading" defaultValue={initialSettings.categoriesHeading} required />
            </div>
            <div className="field">
              <label>Categories intro text</label>
              <textarea name="categoriesBody" rows={3} defaultValue={initialSettings.categoriesBody} required />
            </div>
            <div className="field">
              <label>Featured heading</label>
              <input name="featuredHeading" defaultValue={initialSettings.featuredHeading} required />
            </div>
            <div className="field">
              <label>Featured intro text</label>
              <textarea name="featuredBody" rows={3} defaultValue={initialSettings.featuredBody} required />
            </div>
            <div className="field">
              <label>Footer body</label>
              <textarea name="footerBody" rows={3} defaultValue={initialSettings.footerBody} required />
            </div>
            <div className="field">
              <label>Footer studio heading</label>
              <input name="footerStudioHeading" defaultValue={initialSettings.footerStudioHeading} required />
            </div>
            <div className="field">
              <label>Newsletter placeholder</label>
              <input name="newsletterPlaceholder" defaultValue={initialSettings.newsletterPlaceholder} required />
            </div>
            <div className="field">
              <label>Newsletter button text</label>
              <input name="newsletterButton" defaultValue={initialSettings.newsletterButton} required />
            </div>
            <button className="button" type="submit">
              <Settings size={17} />
              Save site settings
            </button>
          </form>
        </section>

        <section className="admin-card form-grid">
          <h2>Category pages</h2>
          <form className="form-grid" onSubmit={saveCategory} key={selectedCategorySlug || "new-category"}>
            <div className="field">
              <label>Existing category, optional</label>
              <select
                value={selectedCategorySlug}
                onChange={(event) => setSelectedCategorySlug(event.target.value)}
              >
                <option value="">Create new category</option>
                {categoryList.map((category) => (
                  <option value={category.slug} key={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Category name</label>
              <input name="name" defaultValue={selectedCategory?.name ?? ""} required />
            </div>
            <div className="field">
              <label>Slug</label>
              <input name="slug" defaultValue={selectedCategory?.slug ?? ""} placeholder="new-collection" required />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea name="description" rows={4} defaultValue={selectedCategory?.description ?? ""} required />
            </div>
            <div className="field">
              <label>Hero image URL</label>
              <input name="heroImage" defaultValue={uploadedUrl || selectedCategory?.heroImage || ""} placeholder="/uploads/category.webp" />
            </div>
            <div className="field">
              <label>Sort order</label>
              <input name="sortOrder" type="number" defaultValue={selectedCategory?.sortOrder ?? categoryList.length + 1} />
            </div>
            <button className="button" type="submit">
              <Layers size={17} />
              Save category
            </button>
          </form>
        </section>

        <section className="admin-card form-grid">
          <h2>Add or update product</h2>
          <form className="form-grid" onSubmit={saveProduct}>
            <div className="field">
              <label>Product name</label>
              <input name="name" required />
            </div>
            <div className="field">
              <label>Slug</label>
              <input name="slug" placeholder="tiny-bloom-amigurumi" required />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea name="description" rows={4} required />
            </div>
            <div className="field">
              <label>Category</label>
              <select name="categorySlug" defaultValue="crochet-amigurumi">
                {categories.map((category) => (
                  <option value={category.slug} key={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Image URL</label>
              <input key={`product-${uploadedUrl}`} name="imageUrl" defaultValue={uploadedUrl} placeholder="https://..." required />
            </div>
            <div className="field">
              <label>Upload image</label>
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void uploadImage(file);
              }} />
            </div>
            <div className="field">
              <label>Price in paise</label>
              <input name="pricePaise" type="number" min={0} defaultValue={120000} required />
            </div>
            <div className="field">
              <label>Stock</label>
              <input name="stock" type="number" min={0} defaultValue={1} required />
            </div>
            <label>
              <input name="featured" type="checkbox" /> Featured
            </label>
            <button className="button" type="submit">
              <PackagePlus size={17} />
              Save product
            </button>
          </form>
        </section>

        <section className="admin-card form-grid">
          <h2>Commission showcase space</h2>
          <form className="form-grid" onSubmit={saveShowcase}>
            <div className="field">
              <label>Existing ID, optional</label>
              <select name="id" defaultValue="">
                <option value="">Create new tile</option>
                {showcases.map((showcase) => (
                  <option value={showcase.id} key={showcase.id}>
                    {showcase.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Title</label>
              <input name="title" required />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea name="description" rows={4} required />
            </div>
            <div className="field">
              <label>Poster image URL</label>
              <input key={`showcase-${uploadedUrl}`} name="imageUrl" defaultValue={uploadedUrl} placeholder="/uploads/poster.webp" />
            </div>
            <div className="field">
              <label>Sort order</label>
              <input name="sortOrder" type="number" defaultValue={1} />
            </div>
            <button className="button" type="submit">
              <ImagePlus size={17} />
              Save showcase
            </button>
          </form>
        </section>
      </div>

      <section className="admin-card">
        <div className="section-header">
          <h2>Inventory</h2>
          <button className="button secondary" onClick={() => window.location.reload()}>
            <Save size={16} />
            Refresh
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.category.name}</td>
                <td>{formatPrice(product.pricePaise)}</td>
                <td>{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

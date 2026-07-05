import { prisma } from "./db";
import { defaultSiteSettings, seedCategories, seedProducts, seedShowcases } from "./seed-data";

export type CategoryView = {
  name: string;
  slug: string;
  description: string;
  heroImage: string | null;
  sortOrder: number;
};

export type ProductView = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  pricePaise: number;
  currency: string;
  stock: number;
  featured: boolean;
  active: boolean;
  images: string[];
  categorySlug: string;
  categoryName: string;
};

export type ShowcaseView = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  sortOrder: number;
  active: boolean;
};

export type SiteSettings = typeof defaultSiteSettings;

export function formatPrice(pricePaise: number, currency = "INR") {
  if (pricePaise === 0) return "Free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(pricePaise / 100);
}

function fallbackProducts(): ProductView[] {
  const categoryBySlug = new Map(seedCategories.map((category) => [category.slug, category]));
  return seedProducts.map((product) => ({
    ...product,
    id: product.slug,
    currency: "INR",
    categoryName: categoryBySlug.get(product.categorySlug)?.name ?? "Shop"
  }));
}

export async function getCategories(): Promise<CategoryView[]> {
  if (!process.env.DATABASE_URL) {
    return seedCategories.map((category) => ({ ...category, heroImage: category.heroImage ?? null }));
  }

  try {
    return await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  } catch {
    return seedCategories.map((category) => ({ ...category, heroImage: category.heroImage ?? null }));
  }
}

export async function getProducts(): Promise<ProductView[]> {
  if (!process.env.DATABASE_URL) return fallbackProducts();

  try {
    const products = await prisma.product.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      include: { category: true }
    });
    return products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      pricePaise: product.pricePaise,
      currency: product.currency,
      stock: product.stock,
      featured: product.featured,
      active: product.active,
      images: product.images,
      categorySlug: product.category.slug,
      categoryName: product.category.name
    }));
  } catch {
    return fallbackProducts();
  }
}

export async function getProduct(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getCategory(slug: string) {
  const categories = await getCategories();
  return categories.find((category) => category.slug === slug) ?? null;
}

export async function getProductsByCategory(slug: string) {
  const products = await getProducts();
  return products.filter((product) => product.categorySlug === slug);
}

export async function getShowcases(): Promise<ShowcaseView[]> {
  if (!process.env.DATABASE_URL) return seedShowcases;

  try {
    return await prisma.commissionShowcase.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" }
    });
  } catch {
    return seedShowcases;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!process.env.DATABASE_URL) return defaultSiteSettings;

  try {
    const settings = await prisma.siteSetting.findMany();
    return settings.reduce<SiteSettings>(
      (currentSettings, setting) => ({
        ...currentSettings,
        [setting.key]: setting.value
      }),
      defaultSiteSettings
    );
  } catch {
    return defaultSiteSettings;
  }
}

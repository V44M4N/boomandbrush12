import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  description: z.string().min(8),
  pricePaise: z.coerce.number().int().min(0),
  stock: z.coerce.number().int().min(0),
  featured: z.coerce.boolean().default(false),
  active: z.coerce.boolean().default(true),
  images: z.array(z.string().refine((value) => value.startsWith("/") || z.string().url().safeParse(value).success)).min(1),
  categorySlug: z.string().min(2)
});

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [products, categories] = await Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { updatedAt: "desc" } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } })
  ]);

  return NextResponse.json({ products, categories });
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const category = await prisma.category.findUnique({ where: { slug: parsed.data.categorySlug } });
  if (!category) return NextResponse.json({ error: "Category not found" }, { status: 404 });

  const { categorySlug, ...data } = parsed.data;
  const product = await prisma.product.upsert({
    where: { slug: data.slug },
    update: { ...data, categoryId: category.id },
    create: { ...data, categoryId: category.id }
  });

  return NextResponse.json({ product });
}

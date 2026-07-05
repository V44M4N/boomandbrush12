import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaultSiteSettings, seedCategories, seedProducts, seedShowcases } from "../src/lib/seed-data";

const prisma = new PrismaClient();

async function main() {
  for (const category of seedCategories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category
    });
  }

  for (const [key, value] of Object.entries(defaultSiteSettings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value }
    });
  }

  const categories = await prisma.category.findMany();
  const categoryIds = new Map(categories.map((category) => [category.slug, category.id]));

  for (const product of seedProducts) {
    const categoryId = categoryIds.get(product.categorySlug);
    if (!categoryId) continue;
    const { categorySlug, ...data } = product;
    await prisma.product.upsert({
      where: { slug: data.slug },
      update: { ...data, categoryId },
      create: { ...data, categoryId }
    });
  }

  for (const showcase of seedShowcases) {
    await prisma.commissionShowcase.upsert({
      where: { id: showcase.id },
      update: showcase,
      create: showcase
    });
  }

  const email = process.env.ADMIN_EMAIL ?? "admin@boomandbrush.test";
  const password = process.env.ADMIN_PASSWORD ?? "change-this-password";

  await prisma.user.upsert({
    where: { email },
    update: { role: Role.ADMIN },
    create: {
      email,
      name: "Boom & Brush Admin",
      passwordHash: await bcrypt.hash(password, 12),
      role: Role.ADMIN
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

const showcaseSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2),
  description: z.string().min(8),
  imageUrl: z
    .string()
    .refine((value) => value.startsWith("/") || z.string().url().safeParse(value).success)
    .nullable()
    .optional(),
  sortOrder: z.coerce.number().int().default(0),
  active: z.coerce.boolean().default(true)
});

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const showcases = await prisma.commissionShowcase.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json({ showcases });
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = showcaseSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { id, ...data } = parsed.data;
  const showcase = id
    ? await prisma.commissionShowcase.upsert({
        where: { id },
        update: data,
        create: { id, ...data }
      })
    : await prisma.commissionShowcase.create({ data });

  return NextResponse.json({ showcase });
}

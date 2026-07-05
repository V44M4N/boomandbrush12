import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { prisma } from "@/lib/db";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string(),
        quantity: z.number().int().positive()
      })
    )
    .min(1)
});

export async function POST(request: Request) {
  const parsed = checkoutSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid cart" }, { status: 400 });

  const products = await prisma.product.findMany({
    where: { slug: { in: parsed.data.items.map((item) => item.slug) }, active: true }
  });

  const items = parsed.data.items.map((item) => {
    const product = products.find((candidate) => candidate.slug === item.slug);
    if (!product) throw new Error(`Product unavailable: ${item.slug}`);
    if (product.stock < item.quantity) throw new Error(`Insufficient stock: ${product.name}`);
    return { product, quantity: item.quantity };
  });

  const totalPaise = items.reduce((sum, item) => sum + item.product.pricePaise * item.quantity, 0);
  const order = await prisma.order.create({
    data: {
      customerEmail: "pending@example.com",
      status: "PENDING",
      totalPaise,
      items: {
        create: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          unitPricePaise: item.product.pricePaise
        }))
      }
    }
  });

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json({
      error: "Stripe is not configured. Add STRIPE_SECRET_KEY to enable secure checkout.",
      orderId: order.id
    });
  }

  const stripe = new Stripe(secretKey);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    billing_address_collection: "required",
    shipping_address_collection: { allowed_countries: ["IN", "US", "GB", "CA", "AU"] },
    customer_creation: "always",
    metadata: { orderId: order.id },
    line_items: items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: item.product.currency.toLowerCase(),
        unit_amount: item.product.pricePaise,
        product_data: {
          name: item.product.name,
          images: item.product.images.filter((image) => image.startsWith("https://"))
        }
      }
    })),
    success_url: `${siteUrl}/?checkout=success`,
    cancel_url: `${siteUrl}/?checkout=cancelled`
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: session.id }
  });

  return NextResponse.json({ url: session.url });
}

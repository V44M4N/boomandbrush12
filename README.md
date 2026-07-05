# Boom & Brush E-Commerce Store

Production-ready Next.js storefront for Boom & Brush, with Prisma database schema, admin inventory management, editable site settings, cart, authentication, orders, and Stripe Checkout integration.

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`. Admin lives at `/admin`; seed credentials come from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

## Production Notes

- Use PostgreSQL for `DATABASE_URL`.
- Set a strong `NEXTAUTH_SECRET`.
- Use real Stripe keys and configure a webhook for order payment updates.
- Use the admin panel to edit global site text, homepage copy, category content, product inventory, product images, and commission poster/showcase spaces.
# boom---brush
# boom-and-brush

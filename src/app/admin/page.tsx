import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { getSiteSettings } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { AdminDashboard } from "@/components/admin-dashboard";

export default async function AdminPage() {
  const session = await requireAdmin();
  if (!session) redirect("/admin/login");

  const [products, categories, showcases, orders, settings] = await Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { updatedAt: "desc" } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.commissionShowcase.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    getSiteSettings()
  ]);

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <h2>Boom & Brush Admin</h2>
        <p style={{ color: "rgba(255,255,255,.72)" }}>{session.user?.email}</p>
        <Link href="/">View store</Link>
        <Link href="/category/crochet-amigurumi">Crochet section</Link>
        <Link href="/category/commission-work">Commission work</Link>
      </aside>
      <section className="admin-main">
        <div className="section-header">
          <div>
            <p className="eyebrow">CMS</p>
            <h1>Site, inventory, and showcase manager</h1>
          </div>
          <div style={{ color: "var(--muted)" }}>{orders.length} recent orders tracked</div>
        </div>
        <AdminDashboard
          initialProducts={JSON.parse(JSON.stringify(products))}
          categories={JSON.parse(JSON.stringify(categories))}
          initialShowcases={JSON.parse(JSON.stringify(showcases))}
          initialSettings={settings}
        />
      </section>
    </main>
  );
}

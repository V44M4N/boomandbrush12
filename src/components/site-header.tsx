import Link from "next/link";
import { UserRound } from "lucide-react";
import { getCategories, getSiteSettings } from "@/lib/catalog";
import { CartButton } from "./cart-button";

export async function SiteHeader() {
  const [categories, settings] = await Promise.all([getCategories(), getSiteSettings()]);

  return (
    <>
      <div className="announcement">{settings.announcementText}</div>
      <header className="header">
        <nav className="nav" aria-label="Main navigation">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`}>
              {category.name}
            </Link>
          ))}
        </nav>
        <Link className="brand" href="/">
          {settings.brandName}
        </Link>
        <div className="actions">
          <Link className="icon-button" href="/admin/login" aria-label="Admin">
            <UserRound size={20} />
          </Link>
          <CartButton />
        </div>
      </header>
    </>
  );
}

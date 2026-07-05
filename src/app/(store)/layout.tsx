import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="site-shell">
        <SiteHeader />
        <main className="main">{children}</main>
        <SiteFooter />
      </div>
    </CartProvider>
  );
}

import Link from "next/link";
import { getSiteSettings } from "@/lib/catalog";

export async function SiteFooter() {
  const settings = await getSiteSettings();

  return (
    <footer className="footer">
      <div>
        <h2>{settings.brandName}</h2>
        <p>{settings.footerBody}</p>
        <form className="newsletter">
          <input type="email" placeholder={settings.newsletterPlaceholder} aria-label={settings.newsletterPlaceholder} />
          <button type="button">{settings.newsletterButton}</button>
        </form>
      </div>
      <div>
        <h3>Shop</h3>
        <p>
          <Link href="/category/prints">Prints</Link>
          <br />
          <Link href="/category/merchandise">Merchandise</Link>
          <br />
          <Link href="/category/crochet-amigurumi">Crochet Amigurumi</Link>
        </p>
      </div>
      <div>
        <h3>{settings.footerStudioHeading}</h3>
        <p>
          <Link href="/category/commission-work">Commission work</Link>
          <br />
          <Link href="/admin/login">Admin panel</Link>
        </p>
      </div>
    </footer>
  );
}

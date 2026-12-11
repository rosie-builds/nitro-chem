"use client";

import Link from "next/link";
import { brand, footer, nav } from "@/content/site";
import { chapters } from "@/content/curriculum";
import { useLang } from "@/lib/i18n";
import { BrandMark } from "./Icons";

export function SiteFooter() {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark">
                <BrandMark />
              </span>
              <span>
                {t(brand.name)}
                <small>{brand.latin}</small>
              </span>
            </Link>
            <p className="footer-blurb">{t(footer.blurb)}</p>
          </div>

          <div>
            <h4>{lang === "ar" ? "روابط سريعة" : "Quick links"}</h4>
            <div className="footer-links">
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {t(item.label)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4>{lang === "ar" ? "الأبواب" : "Chapters"}</h4>
            <div className="footer-links">
              {chapters.slice(0, 5).map((c) => (
                <Link key={c.slug} href={`/courses/${c.slug}`}>
                  {t(c.title)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <p className="demo-note">{t(footer.demo)}</p>

        <div className="footer-bottom">
          <span>
            © {year} {t(brand.name)} — {t(footer.rights)}
          </span>
          <span>{lang === "ar" ? "صُمم كعرض أعمال" : "Built as a portfolio piece"}</span>
        </div>
      </div>
    </footer>
  );
}

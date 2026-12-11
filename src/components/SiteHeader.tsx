"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, brand } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { BrandMark, IconGlobe } from "./Icons";

export function SiteHeader() {
  const { lang, t, toggle } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label={`${t(brand.name)} — ${t(brand.tagline)}`}>
          <span className="brand-mark">
            <BrandMark />
          </span>
          <span>
            {t(brand.name)}
            <small>{brand.latin}</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link" data-active={isActive(item.href)}>
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggle}
            aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            <span className="globe">
              <IconGlobe size={15} />
            </span>
            <span>{lang === "ar" ? "EN" : "ع"}</span>
          </button>
          <Link href="/courses" className="btn btn-primary btn-sm nav-cta">
            {lang === "ar" ? "ابدأ التعلم" : "Start learning"}
          </Link>
          <button
            type="button"
            className="burger"
            data-open={open}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={lang === "ar" ? "القائمة" : "Menu"}
          >
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} data-active={isActive(item.href)}>
              {t(item.label)}
            </Link>
          ))}
          <Link href="/courses" className="btn btn-primary" style={{ marginTop: 10 }}>
            {lang === "ar" ? "ابدأ التعلم" : "Start learning"}
          </Link>
        </div>
      )}
    </header>
  );
}

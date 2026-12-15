import Link from "next/link";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/gold/", label: "الذهب" },
  { href: "/phones/", label: "الهواتف" },
  { href: "/appliances/", label: "الأجهزة" },
  { href: "/about/", label: "من نحن" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE.name} — الصفحة الرئيسية`}>
          <span className="brand-mark" aria-hidden="true">Au</span>
          <span className="brand-text">
            <strong>{SITE.name}</strong>
            <small>الذهب والهواتف والأجهزة</small>
          </span>
        </Link>
      </div>
      <nav className="nav-scroll" aria-label="أقسام الموقع">
        <div className="wrap nav-inner">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-brand">{SITE.name}</p>
        <p className="footer-text">
          أسعار مرصودة من متاجر الخليج ومن أسواق الذهب العالمية. نذكر المصدر وتاريخ آخر تحديث
          على كل صفحة.
        </p>
        <ul className="footer-links">
          <li><Link href="/gold/">الذهب</Link></li>
          <li><Link href="/phones/">الهواتف</Link></li>
          <li><Link href="/appliances/">الأجهزة المنزلية</Link></li>
          <li><Link href="/about/">من نحن</Link></li>
          <li><Link href="/privacy/">سياسة الخصوصية</Link></li>
        </ul>
        <p className="footer-text">
          للتواصل:{" "}
          <a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a>
        </p>
        <p className="footer-fine">
          الأسعار تتغير. تحقق من سعر المتجر قبل الشراء. هذا الموقع ليس نصيحة مالية.
        </p>
      </div>
    </footer>
  );
}

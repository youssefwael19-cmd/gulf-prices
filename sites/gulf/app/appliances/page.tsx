import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { applianceCategories, formatPrice, formatCheckedDate } from "@/data/prices";

export const metadata: Metadata = pageMetadata({
  title: "أسعار الأجهزة المنزلية في الإمارات والسعودية",
  description:
    "أسعار الثلاجة والغسالة والمكيف والتلفزيون والميكروويف والفرن والسخان والمكنسة في الإمارات بالدرهم والسعودية بالريال، من نون وأمازون وإكسترا وجرير.",
  path: "/appliances/",
  keywords: ["أسعار الأجهزة", "ثلاجة الإمارات", "غسالة السعودية", "مكيف الإمارات"],
});

const faqs = [
  {
    q: "هل السعر يشمل التركيب؟",
    a: "غالبًا لا. التركيب لبعض الأجهزة مثل المكيف والفرن المبني يُدفع عليه مبلغ إضافي. اسأل المتجر قبل الطلب.",
  },
  {
    q: "لماذا لا يوجد سعر لكل موديل؟",
    a: "نرصد موديلًا واحدًا قياسيًا في كل فئة، لأن مقارنة أحجام مختلفة لا تفيد. الأسعار تعرض الحجم المذكور في كل صفحة.",
  },
];

export default function AppliancesPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الأجهزة" }]} />
        <div className="page-head">
          <h1>أسعار الأجهزة المنزلية في الخليج</h1>
          <p className="lede">
            سعر جهاز قياسي في كل فئة، للإمارات والسعودية، مع المتجر والموديل وتاريخ الرصد.
          </p>
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>الجهاز</th>
                  <th className="num">الإمارات</th>
                  <th className="num">السعودية</th>
                </tr>
              </thead>
              <tbody>
                {applianceCategories.map((c) => (
                  <tr key={c.slug}>
                    <td>
                      <Link href={`/appliances/${c.slug}-uae/`}>{c.name}</Link>
                    </td>
                    <td className="num">{c.uae ? formatPrice(c.uae) : "—"}</td>
                    <td className="num">{c.ksa ? formatPrice(c.ksa) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">
            كل رقم لموديل محدد مذكور في صفحته. آخر رصد: {formatCheckedDate("2026-12-13")}.
          </p>
        </div>

        <AdSlot slot="appliancesPage" />

        <h2>أدلة شراء الأجهزة</h2>
        <div className="section-links">
          <Link className="tile" href="/guides/ac-uae/">
            <strong>دليل المكيف — الإمارات</strong>
            <span>القدرة المناسبة والسعر والتوفير</span>
          </Link>
          <Link className="tile" href="/guides/ac-saudi/">
            <strong>دليل المكيف — السعودية</strong>
            <span>القدرة المناسبة والسعر والتوفير</span>
          </Link>
          <Link className="tile" href="/guides/washer-uae/">
            <strong>دليل الغسالة — الإمارات</strong>
            <span>السعة والفتحة الأمامية والسعر</span>
          </Link>
          <Link className="tile" href="/guides/washer-saudi/">
            <strong>دليل الغسالة — السعودية</strong>
            <span>السعة والفتحة الأمامية والسعر</span>
          </Link>
          <Link className="tile" href="/guides/tv-uae/">
            <strong>دليل التلفزيون — الإمارات</strong>
            <span>المقاس المناسب و 4K والسعر</span>
          </Link>
          <Link className="tile" href="/guides/tv-saudi/">
            <strong>دليل التلفزيون — السعودية</strong>
            <span>المقاس المناسب و 4K والسعر</span>
          </Link>
          <Link className="tile" href="/guides/laptop-uae/">
            <strong>دليل اللابتوب — الإمارات</strong>
            <span>المواصفات حسب الاستخدام</span>
          </Link>
          <Link className="tile" href="/guides/laptop-saudi/">
            <strong>دليل اللابتوب — السعودية</strong>
            <span>المواصفات حسب الاستخدام</span>
          </Link>
          <Link className="tile" href="/guides/smartwatch-uae/">
            <strong>دليل الساعة الذكية — الإمارات</strong>
            <span>التوافق والبطارية والشراء</span>
          </Link>
          <Link className="tile" href="/guides/smartwatch-saudi/">
            <strong>دليل الساعة الذكية — السعودية</strong>
            <span>التوافق والبطارية والشراء</span>
          </Link>
        </div>

        <h2>صفحات الإمارات</h2>
        <div className="section-links">
          {applianceCategories.map((c) => (
            <Link className="tile" key={c.slug} href={`/appliances/${c.slug}-uae/`}>
              <strong>{c.name} — الإمارات</strong>
              <span>{c.uae ? formatPrice(c.uae) : "—"}</span>
            </Link>
          ))}
        </div>

        <h2>صفحات السعودية</h2>
        <div className="section-links">
          {applianceCategories.map((c) => (
            <Link className="tile" key={c.slug} href={`/appliances/${c.slug}-saudi/`}>
              <strong>{c.name} — السعودية</strong>
              <span>{c.ksa ? formatPrice(c.ksa) : "—"}</span>
            </Link>
          ))}
        </div>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <div className="chip-row">
          <Link className="chip" href="/phones/">أسعار الهواتف</Link>
          <Link className="chip" href="/gold/">أسعار الذهب</Link>
        </div>
      </div>
    </>
  );
}

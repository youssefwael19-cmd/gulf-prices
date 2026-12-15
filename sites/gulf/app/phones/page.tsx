import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { phones, formatPrice, formatCheckedDate } from "@/data/prices";

export const metadata: Metadata = pageMetadata({
  title: "أسعار الهواتف في الإمارات والسعودية — آيفون وسامسونج وشاومي",
  description:
    "أسعار الهواتف في الإمارات بالدرهم والسعودية بالريال، من نون وأمازون وشرف دي جي وإكسترا وجرير. كل سعر مذكور مع المتجر ويوم الرصد.",
  path: "/phones/",
  keywords: ["أسعار الهواتف", "آيفون الإمارات", "آيفون السعودية", "سامسونج السعودية"],
});

const faqs = [
  {
    q: "هل السعر نفسه في الإمارات والسعودية؟",
    a: "لا. كل متجر يحدد سعره، والضريبة تختلف: 5% في الإمارات و15% في السعودية. لذلك قد يكون الفرق كبيرًا في نفس الهاتف.",
  },
  {
    q: "كم عمر السعر المعروض؟",
    a: "كل صفحة تعرض يوم الرصد بجانب السعر. نرصد الأسعار يدويًا، وقد تتغير في المتجر قبل أن نحدّث الصفحة.",
  },
  {
    q: "لماذا لا يوجد سعر لكل هاتف؟",
    a: "لأننا لا نكتب سعرًا لم نره. إذا لم نجد سعرًا في متجر موثوق، لا نضع رقمًا مخمنًا.",
  },
];

export default function PhonesPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الهواتف" }]} />
        <div className="page-head">
          <h1>أسعار الهواتف في الخليج</h1>
          <p className="lede">
            أقل سعر تحققنا منه لكل هاتف في الإمارات والسعودية. اضغط على الهاتف لترى المتجر
            والمصدر وتاريخ الرصد.
          </p>
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>الهاتف</th>
                  <th className="num">الإمارات</th>
                  <th className="num">السعودية</th>
                </tr>
              </thead>
              <tbody>
                {phones.map((p) => (
                  <tr key={p.slug}>
                    <td>
                      <Link href={`/phones/${p.slug}/`}>
                        {p.name} {p.storage}
                      </Link>
                    </td>
                    <td className="num">{p.uae ? formatPrice(p.uae) : "—"}</td>
                    <td className="num">{p.ksa ? formatPrice(p.ksa) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">
            السعر هو أقل سعر رصدناه، وليس متوسط السوق. الأسعار تتغير يوميًا.
          </p>
        </div>

        <AdSlot slot="phonesPage" />

        <h2>الهواتف بصفحات منفصلة</h2>
        <div className="section-links">
          {phones.map((p) => (
            <Link className="tile" key={p.slug} href={`/phones/${p.slug}/`}>
              <strong>{p.name}</strong>
              <span>
                {p.uae ? formatPrice(p.uae) : "—"} / {p.ksa ? formatPrice(p.ksa) : "—"}
              </span>
            </Link>
          ))}
        </div>

        <h2>هواتف وأدلة جديدة</h2>
        <div className="section-links">
          <Link className="tile" href="/phones/iphone-17/">
            <strong>آيفون 17</strong>
            <span>المواصفات والسعر في الخليج</span>
          </Link>
          <Link className="tile" href="/phones/galaxy-s26/">
            <strong>جالاكسي S26</strong>
            <span>أحدث هواتف سامسونج</span>
          </Link>
          <Link className="tile" href="/phones/xiaomi/">
            <strong>هواتف شاومي</strong>
            <span>Xiaomi و Redmi ونصائح الشراء</span>
          </Link>
          <Link className="tile" href="/phones/oppo/">
            <strong>هواتف أوبو</strong>
            <span>Find X و Reno والفئات</span>
          </Link>
          <Link className="tile" href="/phones/vivo/">
            <strong>هواتف فيفو</strong>
            <span>سلسلة X و V و Y</span>
          </Link>
          <Link className="tile" href="/phones/nothing/">
            <strong>هواتف نوتينج</strong>
            <span>Nothing Phone و Nothing OS</span>
          </Link>
          <Link className="tile" href="/phones/cheapest-uae/">
            <strong>أرخص الهواتف في الإمارات</strong>
            <span>أسعار مرصودة بالدرهم</span>
          </Link>
          <Link className="tile" href="/phones/cheapest-saudi/">
            <strong>أرخص الهواتف في السعودية</strong>
            <span>أسعار مرصودة بالريال</span>
          </Link>
          <Link className="tile" href="/compare/iphone-17-vs-galaxy-s26/">
            <strong>آيفون 17 مقابل جالاكسي S26</strong>
            <span>مقارنة المواصفات والسعر</span>
          </Link>
        </div>

        <h2>أين نرصد الأسعار؟</h2>
        <p>
          نرصد من نون الإمارات والسعودية، وأمازون الإمارات والسعودية، وشرف دي جي، وإكسترا،
          وجرير. نختار أرخص سعر من متجر كبير معروف، لا من بائع غير معروف.
        </p>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <h2>آخر رصد</h2>
        <p className="small">كل الأسعار في هذه الصفحة رُصدت في {formatCheckedDate("2026-12-13")}.</p>

        <div className="chip-row">
          <Link className="chip" href="/appliances/">أسعار الأجهزة</Link>
          <Link className="chip" href="/gold/">أسعار الذهب</Link>
        </div>
      </div>
    </>
  );
}

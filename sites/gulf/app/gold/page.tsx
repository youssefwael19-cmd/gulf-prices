import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldCompareTable, GoldGramTable } from "@/components/gold-table";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { KARATS, formatMoney, formatMoneyRound, gramPrice, kiloPrice } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "أسعار الذهب اليوم في الإمارات والسعودية — كل العيارات",
  description:
    "سعر جرام الذهب اليوم بعيار 24 و22 و21 و18 و14 و12 في الإمارات بالدرهم والسعودية بالريال، وسعر الكيلو، وروابط صفحات كل عيار وكل بلد.",
  path: "/gold/",
  keywords: ["سعر الذهب", "ذهب عيار 24", "ذهب عيار 22", "ذهب عيار 21", "سعر كيلو الذهب"],
});

const faqs = [
  {
    q: "لماذا يختلف سعر الجرام عن سعر المحل؟",
    a: "الرقم في هذه الصفحة هو قيمة المعدن الخام من السوق العالمي. المحل يضيف مصنعية وربحًا، وفي المجوهرات تُضاف ضريبة القيمة المضافة. لذلك سعر المحل أعلى دائمًا.",
  },
  {
    q: "أي عيار هو الأفضل للشراء؟",
    a: "عيار 24 و22 و21 استثمار وللادخار. عيار 18 و14 أنسب للاستخدام اليومي لأنه أصلب وأرخص. عيار 12 قليل الانتشار في الخليج.",
  },
  {
    q: "هل سعر الذهب في الإمارات أقل من السعودية؟",
    a: "سعر المعدن واحد، والفرق يأتي من سعر الصرف والضريبة والمصنعية. الدرهم مربوط بالدولار عند 3.6725، والريال عند 3.75، لذلك تبقى القيمتان متقاربتين.",
  },
];

export default function GoldHubPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "أسعار الذهب اليوم في الإمارات والسعودية",
            description:
              "سعر جرام الذهب بكل العيارات في الإمارات والسعودية مع سعر الكيلو.",
            path: "/gold/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب" }]} />
        <div className="page-head">
          <h1>أسعار الذهب اليوم في الخليج</h1>
          <p className="lede">
            سعر الجرام لكل عيار في الإمارات والسعودية، محسوبًا من سعر الأونصة العالمي وسعر
            الصرف. الأرقام محدّثة عند بناء هذه الصفحة.
          </p>
        </div>

        <div className="card">
          <h2 className="mt-0" style={{ marginTop: 0 }}>سعر الجرام بعيار 24</h2>
          <div className="hero-grid">
            <div className="hero-price">
              <span className="label">الإمارات</span>
              <span className="value">{formatMoney(gramPrice(24, "uae"), "uae")}</span>
            </div>
            <div className="hero-price">
              <span className="label">السعودية</span>
              <span className="value">{formatMoney(gramPrice(24, "ksa"), "ksa")}</span>
            </div>
          </div>
        </div>

        <h2>جدول العيارات في البلدين</h2>
        <GoldCompareTable />
        <p className="small">
          السعر للجرام الواحد من المعدن الخام، بدون مصنعية أو ضريبة.
        </p>
        <GoldSourceNote />

        <h2>صفحات العيارات</h2>
        <div className="grid-2">
          {KARATS.map((k) => (
            <div className="card" key={k.karat}>
              <span className="badge">{k.label}</span>
              <ul className="clean">
                <li>
                  <Link href={`/gold/${k.karat}-karat-uae/`}>الإمارات</Link>
                  <span className="small">{formatMoney(gramPrice(k.karat, "uae"), "uae")}</span>
                </li>
                <li>
                  <Link href={`/gold/${k.karat}-karat-saudi/`}>السعودية</Link>
                  <span className="small">{formatMoney(gramPrice(k.karat, "ksa"), "ksa")}</span>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <h2>سعر الكيلو</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>العيار</th>
                <th className="num">كيلو الإمارات</th>
                <th className="num">كيلو السعودية</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>24</td>
                <td className="num">{formatMoneyRound(kiloPrice(24, "uae"), "uae")}</td>
                <td className="num">{formatMoneyRound(kiloPrice(24, "ksa"), "ksa")}</td>
              </tr>
              <tr>
                <td>22</td>
                <td className="num">{formatMoneyRound(kiloPrice(22, "uae"), "uae")}</td>
                <td className="num">{formatMoneyRound(kiloPrice(22, "ksa"), "ksa")}</td>
              </tr>
              <tr>
                <td>21</td>
                <td className="num">{formatMoneyRound(kiloPrice(21, "uae"), "uae")}</td>
                <td className="num">{formatMoneyRound(kiloPrice(21, "ksa"), "ksa")}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <Link href="/gold/kilo/">صفحة سعر الكيلو بالتفصيل</Link>
        </p>

        <h2>مدن الخليج</h2>
        <div className="section-links">
          <Link className="tile" href="/gold/dubai/">
            <strong>ذهب دبي</strong>
            <span>سعر اليوم في سوق دبي</span>
          </Link>
          <Link className="tile" href="/gold/riyadh/">
            <strong>ذهب الرياض</strong>
            <span>سعر اليوم في السوق السعودي</span>
          </Link>
          <Link className="tile" href="/gold/used-gold/">
            <strong>الذهب المستعمل</strong>
            <span>كيف يُسعَّر وما الذي يخصمه التاجر</span>
          </Link>
          <Link className="tile" href="/gold/sell-gold/">
            <strong>بيع الذهب</strong>
            <span>قيمة ما لديك اليوم</span>
          </Link>
          <Link className="tile" href="/gold/making-charges/">
            <strong>المصنعية</strong>
            <span>ما تدفعه فوق سعر الذهب</span>
          </Link>
          <Link className="tile" href="/gold/gold-vs-dollar/">
            <strong>الذهب والدولار</strong>
            <span>لماذا يتحرك المعدن عكس الدولار</span>
          </Link>
          <Link className="tile" href="/gold/abu-dhabi/">
            <strong>ذهب أبوظبي</strong>
            <span>سعر اليوم في العاصمة</span>
          </Link>
          <Link className="tile" href="/gold/sharjah/">
            <strong>ذهب الشارقة</strong>
            <span>سعر الجرام والمصنعية</span>
          </Link>
          <Link className="tile" href="/gold/ajman/">
            <strong>ذهب عجمان</strong>
            <span>سعر اليوم في الإمارة</span>
          </Link>
          <Link className="tile" href="/gold/jeddah/">
            <strong>ذهب جدة</strong>
            <span>سعر اليوم في جدة</span>
          </Link>
          <Link className="tile" href="/gold/dammam/">
            <strong>ذهب الدمام</strong>
            <span>سعر اليوم في المنطقة الشرقية</span>
          </Link>
          <Link className="tile" href="/gold/makkah/">
            <strong>ذهب مكة المكرمة</strong>
            <span>سعر اليوم في مكة</span>
          </Link>
        </div>

        <h2>أدوات ومقارنات الذهب</h2>
        <div className="section-links">
          <Link className="tile" href="/gold/zakat-calculator/">
            <strong>حاسبة زكاة الذهب</strong>
            <span>النصاب 85 جرامًا و 2.5% بسعر اليوم</span>
          </Link>
          <Link className="tile" href="/gold/karat-converter/">
            <strong>محوّل الوزن والعيار</strong>
            <span>جرام، تولة، أونصة، ونسبة النقاء</span>
          </Link>
          <Link className="tile" href="/gold/tola-uae/">
            <strong>سعر التولة — الإمارات</strong>
            <span>التولة بكل عيار بالدرهم</span>
          </Link>
          <Link className="tile" href="/gold/tola-saudi/">
            <strong>سعر التولة — السعودية</strong>
            <span>التولة بكل عيار بالريال</span>
          </Link>
          <Link className="tile" href="/gold/24-vs-22-karat-uae/">
            <strong>عيار 24 أم عيار 22؟</strong>
            <span>النقاء والسعر والمصنعية</span>
          </Link>
        </div>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <h2>جدول كامل للعيارات في الإمارات</h2>
        <GoldGramTable country="uae" />
        <h2>جدول كامل للعيارات في السعودية</h2>
        <GoldGramTable country="ksa" />

        <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" />
        <OfferLink offerKey="gold-saudi" country="ksa" label="اعرف سعر الذهب" variant="ghost" />
      </div>
    </>
  );
}

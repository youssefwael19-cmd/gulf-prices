import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AdSlot } from "@/components/ad-slot";
import { OfferLink } from "@/components/offer-link";
import { GoldSourceNote } from "@/components/source-note";
import { formatMoney, goldTime, gramPrice } from "@/lib/gold";
import { SITE } from "@/lib/site";
import { phones, applianceCategories, formatPrice } from "@/data/prices";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = pageMetadata({
  title: "أسعار الذهب اليوم في الإمارات والسعودية بالدرهم والريال",
  description:
    "سعر جرام الذهب اليوم بعيار 24 و22 و21 و18 في الإمارات والسعودية، مع أسعار هواتف وأجهزة منزلية حقيقية من نون وأمازون وجرير وإكسترا.",
  path: "/",
  type: "website",
  keywords: ["سعر الذهب اليوم", "ذهب الإمارات", "ذهب السعودية", "أسعار الهواتف", "أسعار الأجهزة"],
});

export default function HomePage() {
  const featuredPhones = phones.slice(0, 3);
  const featuredAppliances = applianceCategories.slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "أسعار الخليج",
          url: SITE.url + "/",
          inLanguage: "ar",
          potentialAction: {
            "@type": "SearchAction",
            target: SITE.url + "/search/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <div className="wrap">
        <section className="page-head">
          <span className="updated">
            <span className="dot" aria-hidden="true" /> آخر تحديث للذهب: {goldTime}
          </span>
          <h1>أسعار الذهب والهواتف والأجهزة في الخليج</h1>
          <p className="lede">
            أرقام حقيقية من سوق الذهب العالمي ومن متاجر الإمارات والسعودية. كل صفحة تعرض
            المصدر وتاريخ آخر رصد، حتى تعرف كم عمر السعر قبل أن تشتري.
          </p>
        </section>

        <section className="card price-hero" aria-labelledby="gold-today">
          <h2 id="gold-today" className="mt-0" style={{ marginTop: 0 }}>
            سعر الذهب اليوم
          </h2>
          <div className="hero-grid">
            <div className="hero-price">
              <span className="label">جرام 24 — الإمارات</span>
              <span className="value">{formatMoney(gramPrice(24, "uae"), "uae")}</span>
            </div>
            <div className="hero-price">
              <span className="label">جرام 24 — السعودية</span>
              <span className="value">{formatMoney(gramPrice(24, "ksa"), "ksa")}</span>
            </div>
            <div className="hero-price">
              <span className="label">جرام 22 — الإمارات</span>
              <span className="value">{formatMoney(gramPrice(22, "uae"), "uae")}</span>
            </div>
            <div className="hero-price">
              <span className="label">جرام 22 — السعودية</span>
              <span className="value">{formatMoney(gramPrice(22, "ksa"), "ksa")}</span>
            </div>
          </div>
          <div className="chip-row">
            <Link className="chip" href="/gold/">كل أسعار الذهب</Link>
            <Link className="chip" href="/gold/dubai/">ذهب دبي</Link>
            <Link className="chip" href="/gold/riyadh/">ذهب الرياض</Link>
            <Link className="chip" href="/gold/sell-gold/">بيع الذهب</Link>
          </div>
          <GoldSourceNote />
        </section>

        <AdSlot slot="homeTop" />

        <section aria-labelledby="phones-today">
          <h2 id="phones-today">أسعار الهواتف</h2>
          <p className="small">أقل سعر تحققنا منه في آخر رصد، بالدرهم والريال.</p>
          <div className="card">
            <ul className="clean">
              {featuredPhones.map((p) => (
                <li key={p.slug}>
                  <Link href={`/phones/${p.slug}/`}>
                    {p.name} — {p.storage}
                  </Link>
                  <span className="small">
                    {p.uae ? formatPrice(p.uae) : "—"} / {p.ksa ? formatPrice(p.ksa) : "—"}
                  </span>
                </li>
              ))}
            </ul>
            <Link className="chip" href="/phones/">كل الهواتف</Link>
          </div>
        </section>

        <section aria-labelledby="appliances-today">
          <h2 id="appliances-today">أسعار الأجهزة المنزلية</h2>
          <div className="card">
            <ul className="clean">
              {featuredAppliances.map((c) => (
                <li key={c.slug}>
                  <Link href={`/appliances/${c.slug}-uae/`}>{c.name}</Link>
                  <span className="small">
                    {c.uae ? formatPrice(c.uae) : "—"} / {c.ksa ? formatPrice(c.ksa) : "—"}
                  </span>
                </li>
              ))}
            </ul>
            <Link className="chip" href="/appliances/">كل الأجهزة</Link>
          </div>
        </section>

        <AdSlot slot="homeMid" />

        <section aria-labelledby="all-sections">
          <h2 id="all-sections">أقسام الموقع</h2>
          <div className="section-links">
            <Link className="tile" href="/gold/">
              <strong>الذهب</strong>
              <span>كل العيارات، دبي، الرياض، المصنعية</span>
            </Link>
            <Link className="tile" href="/gold/24-karat-uae/">
              <strong>ذهب 24 الإمارات</strong>
              <span>سعر الجرام والكيلو</span>
            </Link>
            <Link className="tile" href="/gold/22-karat-saudi/">
              <strong>ذهب 22 السعودية</strong>
              <span>سعر الجرام والكيلو</span>
            </Link>
            <Link className="tile" href="/phones/">
              <strong>الهواتف</strong>
              <span>آيفون، سامسونج، شاومي</span>
            </Link>
            <Link className="tile" href="/appliances/">
              <strong>الأجهزة</strong>
              <span>ثلاجة، غسالة، مكيف</span>
            </Link>
            <Link className="tile" href="/gold/kilo/">
              <strong>سعر الكيلو</strong>
              <span>الذهب بالكيلو في البلدين</span>
            </Link>
          </div>
        </section>

        <section aria-labelledby="gold-cities-tools">
          <h2 id="gold-cities-tools">ذهب المدن وأدوات الذهب</h2>
          <div className="section-links">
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
              <span>سوق الذهب في جدة</span>
            </Link>
            <Link className="tile" href="/gold/dammam/">
              <strong>ذهب الدمام</strong>
              <span>سعر اليوم في المنطقة الشرقية</span>
            </Link>
            <Link className="tile" href="/gold/makkah/">
              <strong>ذهب مكة المكرمة</strong>
              <span>سعر اليوم في مكة</span>
            </Link>
            <Link className="tile" href="/gold/zakat-calculator/">
              <strong>حاسبة زكاة الذهب</strong>
              <span>النصاب و 2.5% بسعر اليوم</span>
            </Link>
            <Link className="tile" href="/gold/karat-converter/">
              <strong>محوّل الوزن والعيار</strong>
              <span>جرام، تولة، أونصة، نقاء</span>
            </Link>
            <Link className="tile" href="/gold/tola-uae/">
              <strong>سعر التولة — الإمارات</strong>
              <span>التولة لكل عيار بالدرهم</span>
            </Link>
            <Link className="tile" href="/gold/tola-saudi/">
              <strong>سعر التولة — السعودية</strong>
              <span>التولة لكل عيار بالريال</span>
            </Link>
            <Link className="tile" href="/gold/24-vs-22-karat-uae/">
              <strong>عيار 24 أم عيار 22؟</strong>
              <span>مقارنة النقاء والسعر</span>
            </Link>
          </div>
        </section>

        <section aria-labelledby="phones-appliances-new">
          <h2 id="phones-appliances-new">هواتف وأجهزة: أدلة وصفحات جديدة</h2>
          <div className="section-links">
            <Link className="tile" href="/phones/iphone-17/">
              <strong>آيفون 17</strong>
              <span>المواصفات والسعر في الخليج</span>
            </Link>
            <Link className="tile" href="/phones/galaxy-s26/">
              <strong>جالاكسي S26</strong>
              <span>أحدث هواتف سامسونج</span>
            </Link>
            <Link className="tile" href="/compare/iphone-17-vs-galaxy-s26/">
              <strong>آيفون 17 مقابل S26</strong>
              <span>مقارنة كاملة بالمواصفات</span>
            </Link>
            <Link className="tile" href="/phones/cheapest-uae/">
              <strong>أرخص الهواتف في الإمارات</strong>
              <span>أسعار مرصودة بالدرهم</span>
            </Link>
            <Link className="tile" href="/phones/cheapest-saudi/">
              <strong>أرخص الهواتف في السعودية</strong>
              <span>أسعار مرصودة بالريال</span>
            </Link>
            <Link className="tile" href="/phones/xiaomi/">
              <strong>هواتف شاومي</strong>
              <span>Xiaomi و Redmi ونصائح الشراء</span>
            </Link>
            <Link className="tile" href="/guides/ac-uae/">
              <strong>دليل المكيف</strong>
              <span>القدرة والسعر والتوفير</span>
            </Link>
            <Link className="tile" href="/guides/laptop-uae/">
              <strong>دليل اللابتوب</strong>
              <span>المواصفات حسب الاستخدام</span>
            </Link>
            <Link className="tile" href="/guides/smartwatch-uae/">
              <strong>دليل الساعة الذكية</strong>
              <span>التوافق والبطارية والشراء</span>
            </Link>
          </div>
        </section>

        <section>
          <h2>كيف نعمل</h2>
          <p>
            نأخذ سعر الذهب من السوق العالمي ونحوّله بسعر الصرف الرسمي. أما أسعار الهواتف
            والأجهزة فنرصدها بأنفسنا من نون وأمازون الإمارات والسعودية وشرف دي جي وإكسترا
            وجرير، ونسجّل يوم الرصد. لا نكتب سعرًا لم نره.
          </p>
          <p>
            إذا رأيت سعرًا قديمًا أو رابطًا لا يعمل، اكتب لنا على{" "}
            <a href="mailto:youssefwael19@gmail.com">youssefwael19@gmail.com</a>.
          </p>
          <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" variant="ghost" />
        </section>
      </div>
    </>
  );
}

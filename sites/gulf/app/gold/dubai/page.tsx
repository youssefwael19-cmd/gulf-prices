import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldGramTable } from "@/components/gold-table";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { formatMoney, gramPrice, goldTime } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "سعر الذهب في دبي اليوم بالدرهم — عيار 24 و22 و21 و18",
  description:
    "سعر جرام الذهب اليوم في دبي بالدرهم الإماراتي لكل عيار، مع شرح سوق الذهب في دبي والضريبة والمصنعية وأماكن المقارنة قبل الشراء.",
  path: "/gold/dubai/",
  keywords: ["سعر الذهب في دبي", "ذهب دبي اليوم", "سوق الذهب دبي", "سعر الجرام دبي"],
});

const faqs = [
  {
    q: "هل الذهب في دبي أرخص من بلدي؟",
    a: "سعر المعدن نفسه في العالم كله. دبي تجذب المشترين لأن المصنعية قابلة للتفاوض وكثرة المحلات ترفع المنافسة، لكن الضريبة على المجوهرات تُضاف عند الشراء.",
  },
  {
    q: "هل تُضاف ضريبة على الذهب في دبي؟",
    a: "المجوهرات عليها ضريبة قيمة مضافة 5%. السبائك الاستثمارية بعيار معين غالبًا معفاة. تحقق من المحل قبل الدفع، لأن التطبيق يختلف بحسب المنتج.",
  },
  {
    q: "أين أشتري الذهب في دبي؟",
    a: "سوق الذهب في ديرة هو المكان التقليدي، وفيه محلات كثيرة متجاورة. أيضًا توجد محلات في مول الإمارات ومراكز أخرى. قارن ثلاث محلات على الأقل.",
  },
];

export default function DubaiGoldPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "سعر الذهب في دبي اليوم",
            description: "سعر جرام الذهب في دبي بكل العيارات بالدرهم.",
            path: "/gold/dubai/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "دبي" }]} />
        <div className="page-head">
          <h1>سعر الذهب في دبي اليوم</h1>
          <p className="lede">
            سعر المعدن الخام بالدرهم الإماراتي لكل عيار. آخر تحديث: {goldTime} بتوقيت دبي.
          </p>
        </div>

        <div className="card price-hero">
          <div className="hero-grid">
            {[24, 22, 21, 18].map((k) => (
              <div className="hero-price" key={k}>
                <span className="label">جرام {k}</span>
                <span className="value">{formatMoney(gramPrice(k, "uae"), "uae")}</span>
              </div>
            ))}
          </div>
        </div>

        <h2>جدول أسعار دبي كامل</h2>
        <GoldGramTable country="uae" />
        <GoldSourceNote />

        <h2>كيف يعمل سوق الذهب في دبي؟</h2>
        <p>
          دبي مركز تجارة ذهب كبير، وفيه سوق الذهب في ديرة بمئات المحلات. الأسعار تُعلن
          بالدرهم، والدرهم مربوط بالدولار عند 3.6725، لذلك يتحرك سعر الذهب في دبي مع
          الأونصة العالمية مباشرة.
        </p>
        <p>
          الفرق بين محل وآخر ليس في سعر المعدن، بل في المصنعية والتصميم. المحلات في السوق
          القديم تقبل التفاوض أكثر من المولات. اسأل عن سعر الجرام والمصنعية على حدة، ولا
          تسأل عن السعر النهائي فقط.
        </p>

        <h2>قبل أن تشتري في دبي</h2>
        <ul className="bullets">
          <li>اطلب فاتورة فيها الوزن والعيار وسعر الجرام والمصنعية.</li>
          <li>تأكد من الدمغة الرسمية على القطعة.</li>
          <li>احسب الضريبة في ذهنك قبل المقارنة بسعر بلدك.</li>
          <li>إذا أردت الاستثمار، اشتر سبائك لا مجوهرات.</li>
        </ul>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <div className="chip-row">
          <Link className="chip" href="/gold/riyadh/">ذهب الرياض</Link>
          <Link className="chip" href="/gold/making-charges/">المصنعية</Link>
          <Link className="chip" href="/gold/sell-gold/">بيع الذهب</Link>
          <Link className="chip" href="/gold/">كل العيارات</Link>
        </div>

        <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}

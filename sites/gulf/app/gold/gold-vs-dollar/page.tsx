import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { formatMoney, formatPlain, gold, gramPrice } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "الذهب والدولار: لماذا يتحرك سعر الذهب عكس الدولار",
  description:
    "شرح العلاقة بين سعر الذهب والدولار، وسعر الأونصة اليوم، ولماذا يرتبط الدرهم والريال بالدولار فيبقى سعر الذهب متقاربًا في الإمارات والسعودية.",
  path: "/gold/gold-vs-dollar/",
  keywords: ["الذهب والدولار", "سعر الأونصة", "علاقة الذهب بالدولار", "الدرهم والدولار"],
});

const faqs = [
  {
    q: "لماذا يرتفع الذهب عندما يضعف الدولار؟",
    a: "الذهب يُسعَّر بالدولار عالميًا. إذا ضعف الدولار أمام العملات الأخرى، يصبح الذهب أرخص لحاملي تلك العملات، فيزيد الطلب ويرتفع السعر بالدولار.",
  },
  {
    q: "هل يتأثر سعر الذهب في الخليج بالدولار؟",
    a: "نعم. الدرهم مربوط بالدولار عند 3.6725 والريال عند 3.75. لذلك ينتقل ارتفاع سعر الأونصة بالدولار إلى السعر المحلي مباشرة.",
  },
  {
    q: "ما الفرق بين سعر الأونصة وسعر الجرام؟",
    a: "الأونصة 31.1035 جرام. نقسم سعر الأونصة على هذا الرقم لنحصل على سعر الجرام الخالص، ثم نضرب في نقاء العيار.",
  },
];

export default function GoldVsDollarPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "الذهب والدولار",
            description: "العلاقة بين سعر الذهب والدولار وسعر الصرف في الخليج.",
            path: "/gold/gold-vs-dollar/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "الذهب والدولار" }]} />
        <div className="page-head">
          <h1>الذهب والدولار</h1>
          <p className="lede">
            سعر الذهب يُعلن بالدولار، والعملات الخليجية مربوطة بالدولار. هذا يجعل الحساب
            بسيطًا، ويشرح لماذا تتحرك الأسعار المحلية مع الأونصة.
          </p>
        </div>

        <div className="card">
          <ul className="clean">
            <li>
              <span>سعر الأونصة اليوم</span>
              <span dir="ltr" className="value" style={{ fontWeight: 700 }}>
                ${formatPlain(gold.usdPerOunce)}
              </span>
            </li>
            <li>
              <span>دولار / درهم</span>
              <span dir="ltr">{gold.aed}</span>
            </li>
            <li>
              <span>دولار / ريال</span>
              <span dir="ltr">{gold.sar}</span>
            </li>
            <li>
              <span>جرام 24 في الإمارات</span>
              <span>{formatMoney(gramPrice(24, "uae"), "uae")}</span>
            </li>
            <li>
              <span>جرام 24 في السعودية</span>
              <span>{formatMoney(gramPrice(24, "ksa"), "ksa")}</span>
            </li>
          </ul>
        </div>

        <h2>العلاقة العكسية</h2>
        <p>
          الذهب يُقاس بالدولار. عندما يقوى الدولار، يحتاج المشتري في بلد آخر إلى مزيد من
          عملته لشراء نفس الأونصة، فيقل الطلب ويهبط السعر. والعكس صحيح عند ضعف الدولار.
        </p>
        <p>
          العلاقة ليست قانونًا ثابتًا. أحيانًا يرتفع الذهب والدولار معًا، خاصة في أوقات
          الخوف من التضخم أو الحروب، لأن الناس تلجأ إلى الذهب كملاذ آمن.
        </p>

        <h2>لماذا سعر الخليج قريب من السعر العالمي؟</h2>
        <p>
          الدرهم مربوط بالدولار عند 3.6725 والريال عند 3.75. هذا الربط يمنع تقلبات سعر
          الصرف، لذلك ينتقل سعر الأونصة إلى السوق المحلي بدون مفاجآت. الفرق بين الإمارات
          والسعودية يأتي من سعر الصرف والضريبة والمصنعية، لا من سعر المعدن.
        </p>

        <h2>ما الذي يحرك سعر الذهب؟</h2>
        <ul className="bullets">
          <li>أسعار الفائدة في أمريكا: الفائدة الأعلى تنافس الذهب.</li>
          <li>التضخم: يزيد الطلب على الذهب.</li>
          <li>الطلب من البنوك المركزية والمشغولات.</li>
          <li>الأحداث السياسية والأزمات.</li>
        </ul>

        <GoldSourceNote />

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <div className="chip-row">
          <Link className="chip" href="/gold/">كل العيارات</Link>
          <Link className="chip" href="/gold/kilo/">سعر الكيلو</Link>
          <Link className="chip" href="/gold/dubai/">ذهب دبي</Link>
        </div>

        <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}

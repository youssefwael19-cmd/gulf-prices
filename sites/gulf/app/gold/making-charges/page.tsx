import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { formatMoney, gramPrice } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "المصنعية على الذهب في الإمارات والسعودية — كيف تحسبها",
  description:
    "ما هي مصنعية الذهب، وكيف تُحسب بالجرام أو بالنسبة المئوية، وكيف تقارن بين محلين، مع سعر الجرام اليوم لتقدر السعر النهائي.",
  path: "/gold/making-charges/",
  keywords: ["مصنعية الذهب", "حساب المصنعية", "مصنعية عيار 21", "مصنعية الذهب دبي"],
});

const faqs = [
  {
    q: "ما هي المصنعية؟",
    a: "هي أجر الصياغة وربح المحل، تُضاف فوق سعر المعدن. في المشغولات البسيطة تكون قليلة، وفي القطع المصممة أو الماركات تكون مرتفعة.",
  },
  {
    q: "هل المصنعية ثابتة في كل المحلات؟",
    a: "لا. كل محل يحددها. في السوق كثيف المنافسة يمكن التفاوض عليها، خاصة إذا اشتريت أكثر من قطعة.",
  },
  {
    q: "هل تعود المصنعية عند البيع؟",
    a: "في الغالب لا. التاجر يشتري المعدن، والمصنعية التي دفعتها تُعتبر تكلفة استخدام. لهذا المجوهرات ليست أفضل وسيلة ادخار.",
  },
  {
    q: "كيف أحسب السعر النهائي؟",
    a: "الوزن × سعر جرام العيار + المصنعية + الضريبة. اطلب من المحل أن يكتب كل بند على حدة في الفاتورة.",
  },
];

export default function MakingChargesPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "المصنعية على الذهب في الخليج",
            description: "شرح المصنعية وكيف تحسب السعر النهائي.",
            path: "/gold/making-charges/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "المصنعية" }]} />
        <div className="page-head">
          <h1>المصنعية على الذهب</h1>
          <p className="lede">
            سعر الذهب ليس السعر النهائي. المصنعية والضريبة يغيران الفاتورة. هنا شرح واضح
            لماذا، وكيف تقارن.
          </p>
        </div>

        <h2>مثال على الحساب</h2>
        <div className="card">
          <p className="small">قطعة وزنها 5 جرامات عيار 21 في الإمارات:</p>
          <ul className="clean">
            <li>
              <span>قيمة المعدن (5 × {formatMoney(gramPrice(21, "uae"), "uae")})</span>
              <span>{formatMoney(gramPrice(21, "uae") * 5, "uae")}</span>
            </li>
            <li>
              <span>المصنعية</span>
              <span className="small">يحددها المحل</span>
            </li>
            <li>
              <span>ضريبة القيمة المضافة على المجوهرات 5%</span>
              <span className="small">على المجموع</span>
            </li>
          </ul>
          <p className="small">
            لا نضع رقمًا للمصنعية لأنه لا يوجد سعر موحد، ويختلف بحسب التصميم والمحل
            والمدينة. اطلبه من البائع.
          </p>
        </div>

        <h2>طرق حساب المصنعية</h2>
        <ul className="bullets">
          <li>
            <strong>بالجرام:</strong> مبلغ ثابت لكل جرام. أسهل طريقة للمقارنة.
          </li>
          <li>
            <strong>بالنسبة:</strong> نسبة من قيمة المعدن. ترتفع مع سعر الذهب.
          </li>
          <li>
            <strong>سعر نهائي للقطعة:</strong> شائع في القطع المصممة. هنا يجب أن تطرح قيمة
            المعدن لتعرف المصنعية الحقيقية.
          </li>
        </ul>

        <h2>كيف تقارن بين محلين؟</h2>
        <p>
          لا تقارن السعر النهائي فقط. اسأل كل محل عن سعر الجرام، والمصنعية لكل جرام، والوزن
          الصافي. بعدها قارن. قطعة أرخص قد تكون أخف وزنًا أو مصنعيتها أعلى.
        </p>

        <h2>هل الضريبة على المصنعية أم على المعدن؟</h2>
        <p>
          في المجوهرات، ضريبة القيمة المضافة تُحسب على السعر النهائي، أي المعدن والمصنعية
          معًا. النسبة 5% في الإمارات و15% في السعودية. السبائك الاستثمارية قد تكون معفاة،
          بحسب الشروط.
        </p>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <div className="chip-row">
          <Link className="chip" href="/gold/">سعر الذهب اليوم</Link>
          <Link className="chip" href="/gold/used-gold/">الذهب المستعمل</Link>
          <Link className="chip" href="/gold/sell-gold/">بيع الذهب</Link>
        </div>

        <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}

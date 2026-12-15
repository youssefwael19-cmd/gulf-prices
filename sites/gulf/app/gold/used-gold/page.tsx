import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { formatMoney, gramPrice, goldTime } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "سعر الذهب المستعمل اليوم في الإمارات والسعودية",
  description:
    "كيف يُسعَّر الذهب المستعمل في الإمارات والسعودية، ولماذا يدفع التاجر أقل من سعر الجرام، مع قيمة الجرام اليوم لكل عيار.",
  path: "/gold/used-gold/",
  keywords: ["سعر الذهب المستعمل", "بيع ذهب مستعمل", "ذهب مستعمل دبي", "ذهب مستعمل الرياض"],
});

const faqs = [
  {
    q: "هل يُشترى الذهب المستعمل بسعر الجرام اليوم؟",
    a: "لا في الغالب. التاجر يخصم هامشًا لأنه سيعيد الصهر أو إعادة البيع. اطلب عرضًا من تاجرين على الأقل.",
  },
  {
    q: "هل المصنعية تُحسب في الذهب المستعمل؟",
    a: "غالبًا لا. التاجر يهتم بوزن المعدن الخالص، والمصنعية التي دفعت يوم الشراء لا تعود إليك.",
  },
  {
    q: "ما الذي يخفض سعر الذهب المستعمل؟",
    a: "نقص الوزن عن المسجل، وجود أحجار أو زخارف غير ذهبية، انكسار القطعة، أو عدم وجود فاتورة. الوزن الدقيق هو أهم عامل.",
  },
];

export default function UsedGoldPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "سعر الذهب المستعمل في الخليج",
            description: "كيف يُسعَّر الذهب المستعمل، وقيمة الجرام اليوم.",
            path: "/gold/used-gold/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "الذهب المستعمل" }]} />
        <div className="page-head">
          <h1>سعر الذهب المستعمل اليوم</h1>
          <p className="lede">
            القيمة الحقيقية للذهب المستعمل تُحسب من وزن المعدن الخالص، لا من سعر الشراء
            القديم. هذه قيمة الجرام اليوم. آخر تحديث: {goldTime}.
          </p>
        </div>

        <div className="card">
          <h2 className="mt-0" style={{ marginTop: 0 }}>قيمة جرام الذهب الخام</h2>
          <div className="hero-grid">
            <div className="hero-price">
              <span className="label">عيار 22 — الإمارات</span>
              <span className="value">{formatMoney(gramPrice(22, "uae"), "uae")}</span>
            </div>
            <div className="hero-price">
              <span className="label">عيار 22 — السعودية</span>
              <span className="value">{formatMoney(gramPrice(22, "ksa"), "ksa")}</span>
            </div>
            <div className="hero-price">
              <span className="label">عيار 21 — الإمارات</span>
              <span className="value">{formatMoney(gramPrice(21, "uae"), "uae")}</span>
            </div>
            <div className="hero-price">
              <span className="label">عيار 21 — السعودية</span>
              <span className="value">{formatMoney(gramPrice(21, "ksa"), "ksa")}</span>
            </div>
          </div>
        </div>

        <h2>كيف يحسب التاجر سعر الذهب المستعمل؟</h2>
        <p>
          يزن التاجر القطعة، يطرح وزن الأحجار غير الذهبية، ثم يضرب الوزن في سعر الجرام
          لعيارها. بعد ذلك يخصم هامشه. الهامش يختلف من تاجر لآخر ومن مدينة لأخرى، ولا يوجد
          رقم ثابت. لهذا العرض الأول ليس دائمًا أفضل عرض.
        </p>
        <p>
          إذا كانت القطعة مكسورة أو قديمة، قد يخفض التاجر السعر أكثر. القطع الجميلة قد
          تُشترى بسعر أعلى قليلًا لأنها تُباع كما هي.
        </p>

        <h2>خطوات قبل أن تبيع</h2>
        <ul className="bullets">
          <li>زن القطعة في ميزان دقيق قبل أن تذهب.</li>
          <li>اعرف عيارها من الدمغة أو الفاتورة.</li>
          <li>احسب القيمة بنفسك من جدول العيارات.</li>
          <li>خذ عرضين أو ثلاثة عروض في نفس اليوم.</li>
          <li>لا تسلّم الذهب قبل أن تعرف السعر النهائي كتابةً.</li>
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
          <Link className="chip" href="/gold/sell-gold/">حاسبة البيع</Link>
          <Link className="chip" href="/gold/making-charges/">المصنعية</Link>
          <Link className="chip" href="/gold/">كل العيارات</Link>
        </div>

        <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}

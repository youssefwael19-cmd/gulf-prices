import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { KARATS, formatMoney, gramPrice, goldTime } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "بيع الذهب اليوم — قيمة جرامك في الإمارات والسعودية",
  description:
    "كم يساوي ذهبك اليوم؟ قيمة الجرام لكل عيار بالدرهم والريال، وخطوات بيع آمنة في دبي والرياض، وما الذي يخصمه التاجر من السعر.",
  path: "/gold/sell-gold/",
  keywords: ["بيع الذهب", "كم يساوي ذهبي", "سعر بيع الذهب", "بيع ذهب دبي", "بيع ذهب الرياض"],
});

const faqs = [
  {
    q: "هل أبيع الذهب الآن أم أنتظر؟",
    a: "لا نعطي نصيحة استثمارية. السعر يتغير كل يوم. قرر على أساس حاجتك للمال، لا على توقع سعر الغد.",
  },
  {
    q: "كم يخصم التاجر عند الشراء مني؟",
    a: "يخصم هامشًا يختلف من تاجر لآخر. لا يوجد نسبة ثابتة. اطلب عرضين على الأقل وقارن المبلغ النهائي.",
  },
  {
    q: "هل أحتاج فاتورة لبيع الذهب؟",
    a: "الفاتورة تساعد، لكن كثيرًا من التجار يقبلون الذهب بدونها بعد الوزن والفحص. في بعض البلدان قد يُطلب إثبات هوية.",
  },
];

export default function SellGoldPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "بيع الذهب في الإمارات والسعودية",
            description: "قيمة الجرام اليوم وخطوات بيع الذهب بأمان.",
            path: "/gold/sell-gold/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "بيع الذهب" }]} />
        <div className="page-head">
          <h1>كم يساوي ذهبك اليوم؟</h1>
          <p className="lede">
            القيمة تعتمد على ثلاثة أشياء: الوزن، العيار، وسعر الجرام في يوم البيع. هذا سعر
            المعدن اليوم. آخر تحديث: {goldTime}.
          </p>
        </div>

        <h2>قيمة الجرام حسب العيار</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>العيار</th>
                <th className="num">الإمارات</th>
                <th className="num">السعودية</th>
              </tr>
            </thead>
            <tbody>
              {KARATS.map((k) => (
                <tr key={k.karat}>
                  <td>{k.label}</td>
                  <td className="num">{formatMoney(gramPrice(k.karat, "uae"), "uae")}</td>
                  <td className="num">{formatMoney(gramPrice(k.karat, "ksa"), "ksa")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>مثال حساب سريع</h2>
        <p>
          عندك 10 جرامات عيار 21 في دبي. سعر الجرام اليوم{" "}
          {formatMoney(gramPrice(21, "uae"), "uae")}. القيمة قبل خصم التاجر ={" "}
          {formatMoney(gramPrice(21, "uae") * 10, "uae")}. التاجر سيخصم هامشه من هذا الرقم.
        </p>
        <p>
          في الرياض، 10 جرامات عيار 21 = {formatMoney(gramPrice(21, "ksa") * 10, "ksa")} قبل
          الخصم.
        </p>

        <h2>خطوات البيع الآمن</h2>
        <ul className="bullets">
          <li>زن الذهب في ميزان دقيق، واعرف العيار.</li>
          <li>احسب القيمة من الجدول أعلاه قبل الخروج.</li>
          <li>اذهب إلى تاجر معروف أو سوق رسمي.</li>
          <li>اقبل العرض النهائي كتابةً أو برسالة.</li>
          <li>لا تخلط بين الذهب والفضة أو الأحجار في الوزن.</li>
        </ul>

        <div className="note-box">
          <strong>تنبيه:</strong> هذه الصفحة تعرض سعر المعدن الخام فقط. سعر الشراء الفعلي
          يحدده التاجر بعد الفحص والوزن. الموقع لا يشتري الذهب ولا يقدم نصيحة استثمارية.
        </div>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <div className="chip-row">
          <Link className="chip" href="/gold/used-gold/">الذهب المستعمل</Link>
          <Link className="chip" href="/gold/dubai/">ذهب دبي</Link>
          <Link className="chip" href="/gold/riyadh/">ذهب الرياض</Link>
        </div>

        <OfferLink offerKey="gold-saudi" country="ksa" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}

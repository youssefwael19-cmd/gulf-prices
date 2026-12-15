import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "من نحن — أسعار الخليج",
  description:
    "أسعار الخليج موقع عربي مستقل يعرض أسعار الذهب والهواتف والأجهزة المنزلية في الإمارات والسعودية، بأرقام حقيقية ومصدر وتاريخ رصد واضح.",
  path: "/about/",
  type: "website",
});

export default function AboutPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ label: "من نحن" }]} />
      <div className="page-head">
        <h1>من نحن</h1>
        <p className="lede">
          {SITE.name} موقع عربي مستقل يساعد المتسوق في الإمارات والسعودية على معرفة السعر
          قبل أن يشتري.
        </p>
      </div>

      <h2>ماذا نعرض؟</h2>
      <p>
        أسعار الذهب بالجرام والكيلو لكل عيار، بالدرهم الإماراتي والريال السعودي. وأسعار
        أجهزة منزلية وهواتف من متاجر الخليج الكبيرة: نون، أمازون الإمارات والسعودية، شرف
        دي جي، إكسترا، جرير، وكارفور.
      </p>

      <h2>كيف نحصل على الأرقام؟</h2>
      <p>
        سعر الذهب يأتي من سعر الأونصة العالمي، ونحوّله إلى الدرهم والريال بسعر الصرف
        الرسمي. أسعار الهواتف والأجهزة نرصدها بأنفسنا من صفحات المتاجر، ونسجّل يوم الرصد
        بجانب كل سعر.
      </p>

      <h2>قواعدنا</h2>
      <ul className="bullets">
        <li>لا نكتب سعرًا لم نره. إذا لم نجد رقمًا موثوقًا، نقول ذلك بوضوح.</li>
        <li>كل سعر يظهر مع مصدره وتاريخ رصده.</li>
        <li>الأسعار بالعملة المحلية، ولا نحوّلها بين البلدين لنخفي الفرق.</li>
        <li>الموقع ليس نصيحة مالية ولا ضمانًا للسعر عند المتجر.</li>
      </ul>

      <h2>كيف نكسب المال؟</h2>
      <p>
        قد نستخدم روابط تابعة إلى متاجر مثل نون. إذا اشتريت من خلال رابط تابع، قد نحصل على
        عمولة صغيرة بدون أي زيادة في سعرك. الروابط التابعة تُعلَّم دائمًا، ولا تؤثر على
        ترتيب الأسعار أو اختيار المتجر.
      </p>

      <h2>تصحيح أو اقتراح</h2>
      <p>
        إذا وجدت سعرًا قديمًا أو خطأ في رقم أو رابطًا لا يعمل، اكتب لنا على{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. نراجع الرسائل ونصحح بسرعة.
      </p>

      <div className="chip-row">
        <Link className="chip" href="/privacy/">سياسة الخصوصية</Link>
        <Link className="chip" href="/gold/">أسعار الذهب</Link>
        <Link className="chip" href="/phones/">أسعار الهواتف</Link>
        <Link className="chip" href="/appliances/">أسعار الأجهزة</Link>
      </div>
    </div>
  );
}

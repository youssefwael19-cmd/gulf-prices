import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { KARATS, formatMoneyRound, kiloPrice, gramPrice, goldTime, gold } from "@/lib/gold";
import { formatMoney } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "سعر كيلو الذهب اليوم في الإمارات والسعودية",
  description:
    "سعر كيلو الذهب اليوم عيار 24 و22 و21 و18 بالدرهم والريال، وكيف تحسب الكيلو من سعر الجرام، مع المصدر ووقت التحديث.",
  path: "/gold/kilo/",
  keywords: ["سعر كيلو الذهب", "كيلو ذهب كم", "سعر كيلو الذهب الإمارات", "سعر كيلو الذهب السعودية"],
});

export default function KiloPage() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: "سعر كيلو الذهب في الخليج",
          description: "سعر كيلو الذهب بكل العيارات في الإمارات والسعودية.",
          path: "/gold/kilo/",
        })}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "سعر الكيلو" }]} />
        <div className="page-head">
          <h1>سعر كيلو الذهب اليوم</h1>
          <p className="lede">
            الكيلو 1000 جرام. الأرقام هنا قيمة المعدن الخام، بدون مصنعية أو ضريبة. آخر
            تحديث: {goldTime}.
          </p>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>العيار</th>
                <th className="num">كيلو — الإمارات</th>
                <th className="num">كيلو — السعودية</th>
              </tr>
            </thead>
            <tbody>
              {KARATS.map((k) => (
                <tr key={k.karat}>
                  <td>{k.label}</td>
                  <td className="num">{formatMoneyRound(kiloPrice(k.karat, "uae"), "uae")}</td>
                  <td className="num">{formatMoneyRound(kiloPrice(k.karat, "ksa"), "ksa")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <GoldSourceNote />

        <h2>كيف نحسب سعر الكيلو؟</h2>
        <p>
          نأخذ سعر الأونصة بالدولار، نقسمه على 31.1035 (وزن الأونصة بالجرام)، فنحصل على
          سعر الجرام الخالص بالدولار. بعد ذلك نضرب في نسبة نقاء العيار، ثم في سعر صرف
          الدرهم أو الريال، وأخيرًا نضرب في 1000 للحصول على الكيلو.
        </p>
        <p className="small">
          مثال: جرام عيار 24 = {formatMoney(gramPrice(24, "uae"), "uae")} في الإمارات. الكيلو
          = {formatMoneyRound(kiloPrice(24, "uae"), "uae")}.
        </p>

        <h2>سبيكة كيلو أم سبائك صغيرة؟</h2>
        <p>
          سبيكة الكيلو أرخص في المصنعية لكل جرام، لكن بيعها كاملة أصعب إذا احتجت مبلغًا
          صغيرًا. سبائك 100 جرام أو 50 جرامًا أسهل في البيع السريع. اشتر من جهة معتمدة
          ولها شهادة ورقم تسلسلي.
        </p>

        <h2>سعر الأونصة والجرام</h2>
        <ul className="bullets">
          <li>الكيلو = 1000 جرام = 32.15 أونصة تقريبًا.</li>
          <li>الأونصة العالمية = 31.1035 جرام.</li>
          <li>
            سعر الأونصة المستخدم في هذه الصفحة: {" "}
            <span dir="ltr">
              ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(gold.usdPerOunce)}
            </span>
          </li>
        </ul>

        <div className="chip-row">
          <Link className="chip" href="/gold/">كل العيارات</Link>
          <Link className="chip" href="/gold/dubai/">ذهب دبي</Link>
          <Link className="chip" href="/gold/riyadh/">ذهب الرياض</Link>
        </div>

        <OfferLink offerKey="gold-uae" country="uae" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}

"use client";

import { useState } from "react";

const fmt = new Intl.NumberFormat("en-AE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const fmtShort = new Intl.NumberFormat("en-AE", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function toNumber(value: string): number {
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Zakat on gold. Nisab is 85 grams of pure (24k) gold, the rate is 2.5%.
 * The pure-gold value is weight x purity x price of 24k gram today.
 */
export function ZakatCalculator({
  gram24Uae,
  gram24Ksa,
}: {
  gram24Uae: number;
  gram24Ksa: number;
}) {
  const [weight, setWeight] = useState("100");
  const [karat, setKarat] = useState("21");
  const [country, setCountry] = useState<"uae" | "ksa">("uae");

  const grams = toNumber(weight);
  const purity = Number(karat) / 24;
  const pureGrams = grams * purity;
  const unit = country === "uae" ? "د.إ" : "ر.س";
  const gram24 = country === "uae" ? gram24Uae : gram24Ksa;
  const value = pureGrams * gram24;
  const reachesNisab = pureGrams >= 85;
  const zakat = reachesNisab ? value * 0.025 : 0;

  return (
    <div className="card">
      <p className="card-title">حاسبة زكاة الذهب — النصاب 85 جرامًا من الذهب الخالص</p>
      <div className="hero-grid">
        <label className="hero-price" style={{ cursor: "pointer" }}>
          <span className="label">الوزن بالجرام</span>
          <input
            type="number"
            min={0}
            step="0.1"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            aria-label="وزن الذهب بالجرام"
            style={{ width: 110, fontSize: 18, fontWeight: 700, border: "1px solid var(--line)", borderRadius: 8, padding: "4px 8px", textAlign: "left" }}
            dir="ltr"
          />
        </label>
        <label className="hero-price" style={{ cursor: "pointer" }}>
          <span className="label">العيار</span>
          <select
            value={karat}
            onChange={(e) => setKarat(e.target.value)}
            aria-label="عيار الذهب"
            style={{ fontSize: 17, fontWeight: 700, border: "1px solid var(--line)", borderRadius: 8, padding: "5px 8px", background: "#fff" }}
          >
            <option value="24">عيار 24</option>
            <option value="22">عيار 22</option>
            <option value="21">عيار 21</option>
            <option value="18">عيار 18</option>
            <option value="14">عيار 14</option>
          </select>
        </label>
        <label className="hero-price" style={{ cursor: "pointer" }}>
          <span className="label">البلد</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value as "uae" | "ksa")}
            aria-label="البلد"
            style={{ fontSize: 17, fontWeight: 700, border: "1px solid var(--line)", borderRadius: 8, padding: "5px 8px", background: "#fff" }}
          >
            <option value="uae">الإمارات (د.إ)</option>
            <option value="ksa">السعودية (ر.س)</option>
          </select>
        </label>
      </div>
      <ul className="clean" style={{ marginTop: 12 }}>
        <li>
          <span>ما يعادل ذهبًا خالصًا (عيار 24)</span>
          <span>{fmtShort.format(pureGrams)} جرام</span>
        </li>
        <li>
          <span>قيمة الذهب اليوم</span>
          <span>
            {fmt.format(value)} {unit}
          </span>
        </li>
        <li>
          <span>هل بلغ النصاب؟</span>
          <span>{reachesNisab ? "نعم، 85 جرامًا خالصًا أو أكثر" : "لا، أقل من 85 جرامًا خالصًا"}</span>
        </li>
        <li>
          <span style={{ fontWeight: 700 }}>الزكاة المستحقة (2.5%)</span>
          <span style={{ fontWeight: 700 }}>
            {fmt.format(zakat)} {unit}
          </span>
        </li>
      </ul>
      <p className="small" style={{ marginBottom: 0 }}>
        الحساب تقديري بسعر الذهب اليوم: الوزن × (العيار ÷ 24) × سعر جرام 24. القيمة المطلوبة
        للتقويم عند إخراج الزكاة هي سعر السوق يوم الحول، لا يوم الشراء.
      </p>
    </div>
  );
}

const GRAMS_PER_TOLA = 11.6638;
const GRAMS_PER_OUNCE = 31.1034768;

/** Converts weight between gram, tola and ounce, and shows what it equals in gold value. */
export function GoldConverter({
  gram24Uae,
  gram24Ksa,
}: {
  gram24Uae: number;
  gram24Ksa: number;
}) {
  const [grams, setGrams] = useState("100");
  const [karat, setKarat] = useState("22");
  const [country, setCountry] = useState<"uae" | "ksa">("uae");

  const g = toNumber(grams);
  const purity = Number(karat) / 24;
  const unit = country === "uae" ? "د.إ" : "ر.س";
  const gram24 = country === "uae" ? gram24Uae : gram24Ksa;
  const value = g * purity * gram24;

  return (
    <div className="card">
      <p className="card-title">محوّل وزن الذهب وعياره — من الجرام إلى التولة والأونصة</p>
      <div className="hero-grid">
        <label className="hero-price" style={{ cursor: "pointer" }}>
          <span className="label">الوزن بالجرام</span>
          <input
            type="number"
            min={0}
            step="0.1"
            inputMode="decimal"
            value={grams}
            onChange={(e) => setGrams(e.target.value)}
            aria-label="الوزن بالجرام"
            style={{ width: 110, fontSize: 18, fontWeight: 700, border: "1px solid var(--line)", borderRadius: 8, padding: "4px 8px", textAlign: "left" }}
            dir="ltr"
          />
        </label>
        <label className="hero-price" style={{ cursor: "pointer" }}>
          <span className="label">العيار</span>
          <select
            value={karat}
            onChange={(e) => setKarat(e.target.value)}
            aria-label="العيار"
            style={{ fontSize: 17, fontWeight: 700, border: "1px solid var(--line)", borderRadius: 8, padding: "5px 8px", background: "#fff" }}
          >
            <option value="24">عيار 24 — نقاء 99.9%</option>
            <option value="22">عيار 22 — نقاء 91.7%</option>
            <option value="21">عيار 21 — نقاء 87.5%</option>
            <option value="18">عيار 18 — نقاء 75%</option>
            <option value="14">عيار 14 — نقاء 58.3%</option>
            <option value="12">عيار 12 — نقاء 50%</option>
          </select>
        </label>
        <label className="hero-price" style={{ cursor: "pointer" }}>
          <span className="label">البلد</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value as "uae" | "ksa")}
            aria-label="البلد"
            style={{ fontSize: 17, fontWeight: 700, border: "1px solid var(--line)", borderRadius: 8, padding: "5px 8px", background: "#fff" }}
          >
            <option value="uae">الإمارات (د.إ)</option>
            <option value="ksa">السعودية (ر.س)</option>
          </select>
        </label>
      </div>
      <ul className="clean" style={{ marginTop: 12 }}>
        <li>
          <span>الوزن بالتولة (1 تولة = 11.6638 جرام)</span>
          <span>{fmt.format(g / GRAMS_PER_TOLA)} تولة</span>
        </li>
        <li>
          <span>الوزن بالأونصة (1 أونصة = 31.1035 جرام)</span>
          <span>{fmt.format(g / GRAMS_PER_OUNCE)} أونصة</span>
        </li>
        <li>
          <span>الذهب الخالص في القطعة</span>
          <span>
            {fmt.format(g * purity)} جرام (نقاء {Math.round(purity * 1000) / 10}%)
          </span>
        </li>
        <li>
          <span style={{ fontWeight: 700 }}>قيمة المعدن الخام اليوم</span>
          <span style={{ fontWeight: 700 }}>
            {fmt.format(value)} {unit}
          </span>
        </li>
      </ul>
      <p className="small" style={{ marginBottom: 0 }}>
        القيمة هنا للمعدن فقط، بدون مصنعية ولا ربح تاجر ولا ضريبة. استخدمها لتقارن بين عرض
        وآخر، ثم أضف ما يطلبه المحل.
      </p>
    </div>
  );
}

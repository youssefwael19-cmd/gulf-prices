import { KARATS, formatMoney, formatMoneyRound, gramPrice, kiloPrice } from "@/lib/gold";
import type { Country } from "@/lib/site";

export function GoldGramTable({ country, karats = KARATS }: { country: Country; karats?: readonly { karat: number; label: string }[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>العيار</th>
            <th className="num">سعر الجرام</th>
            <th className="num">سعر الكيلو</th>
          </tr>
        </thead>
        <tbody>
          {karats.map((k) => (
            <tr key={k.karat}>
              <td>{k.label}</td>
              <td className="num">{formatMoney(gramPrice(k.karat, country), country)}</td>
              <td className="num">{formatMoneyRound(kiloPrice(k.karat, country), country)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GoldCompareTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>العيار</th>
            <th className="num">الإمارات (د.إ)</th>
            <th className="num">السعودية (ر.س)</th>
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
  );
}

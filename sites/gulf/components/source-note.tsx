import { goldTime, fxTime } from "@/lib/gold";

export function GoldSourceNote() {
  return (
    <div className="note-box">
      <strong>من أين تأتي أرقام الذهب:</strong> سعر الأونصة العالمي من{" "}
      <a href="https://api.gold-api.com/price/XAU" target="_blank" rel="noopener">
        api.gold-api.com
      </a>{" "}
      (آخر تحديث {goldTime} بتوقيت دبي)، وسعر صرف الدولار من{" "}
      <a href="https://open.er-api.com/v6/latest/USD" target="_blank" rel="noopener">
        open.er-api.com
      </a>{" "}
      (آخر تحديث {fxTime} UTC). نحوّل السعر إلى الدرهم والريال بأنفسنا.
      <br />
      هذا سعر المعدن الخام. سعر المحل يزيد عليه المصنعية والربح، وفي المجوهرات تُضاف
      ضريبة القيمة المضافة. الأرقام تتحدث عند كل بناء للموقع.
    </div>
  );
}

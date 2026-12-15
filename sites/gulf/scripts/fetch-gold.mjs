// Fetches the live gold spot price (USD per ounce) and USD exchange rates,
// then writes data/gold-live.json. If a fetch fails, the last saved snapshot
// stays in place and the page shows its real timestamp.
import { writeFile, readFile } from "node:fs/promises";

const OUT = new URL("../data/gold-live.json", import.meta.url);

async function getJson(url, ms = 15000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  try {
    const [gold, fx] = await Promise.all([
      getJson("https://api.gold-api.com/price/XAU"),
      getJson("https://open.er-api.com/v6/latest/USD"),
    ]);

    const usdPerOunce = Number(gold.price);
    const aed = Number(fx?.rates?.AED);
    const sar = Number(fx?.rates?.SAR);

    if (!(usdPerOunce > 0) || !(aed > 0) || !(sar > 0)) {
      throw new Error("Bad numbers in API response");
    }

    const payload = {
      usdPerOunce: Math.round(usdPerOunce * 100) / 100,
      aed: Math.round(aed * 10000) / 10000,
      sar: Math.round(sar * 10000) / 10000,
      goldUpdatedAt: gold.updatedAt || new Date().toISOString(),
      fxUpdatedAt: fx.time_last_update_utc || new Date().toISOString(),
      sources: {
        gold: "api.gold-api.com",
        fx: "open.er-api.com",
      },
    };

    await writeFile(OUT, JSON.stringify(payload, null, 2) + "\n");
    console.log("Gold snapshot written:", payload.goldUpdatedAt, payload.usdPerOunce);
  } catch (err) {
    try {
      const saved = JSON.parse(await readFile(OUT, "utf8"));
      console.warn(
        "Gold fetch failed, keeping saved snapshot from",
        saved.goldUpdatedAt,
        "-",
        err.message
      );
    } catch {
      console.error("Gold fetch failed and no snapshot exists:", err.message);
      process.exit(1);
    }
  }
}

main();

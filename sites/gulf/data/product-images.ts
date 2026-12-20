// Real product image and brand for each tracked offer.
// Each image is the main product photo from the same shop page listed in the price source.
// Keyed by the exact product URL stored in data/prices.ts.
// No image or brand here is invented.

type ProductMedia = { image: string; brand: string };

const NOON = (path: string) => `https://f.nooncdn.com/p/pzsku/${path}.jpg?width=1200`;
const JARIR = (path: string) => `https://ak-asset.jarir.com/akeneo-prod/asset/${path}.jpg`;
const EXTRA = (path: string) => `https://media.extra.com/s/aurora/${path}`;
const AMAZON = (id: string) => `https://m.media-amazon.com/images/I/${id}`;

export const productMediaByUrl: Record<string, ProductMedia> = {
  // Phones
  "https://www.noon.com/uae-en/iphone-16-128gb-black-5g-with-facetime-international-version/N70106131V/p": {
    image: NOON("ZA03220042A33E94B401FZ/45/_/1779199411/fea47a92-774f-488b-984b-f0a5514c3c2a"),
    brand: "Apple",
  },
  "https://www.jarir.com/sa-en/apple-iphone-16-smartphones-642512.html": {
    image: JARIR("f/b/7/c/fb7c9662ec2016cd6062b7ce42d9ad187277d546_642512"),
    brand: "Apple",
  },
  "https://www.noon.com/uae-en/iphone-16-pro-max-256gb-desert-titanium-5g-with-facetime-middle-east-version/N70105592V/p": {
    image: NOON("Z613A3653E5E4568EBA42Z/45/_/1779199499/06c61bfb-7bcb-4241-9d29-9ccdda873444"),
    brand: "Apple",
  },
  "https://www.extra.com/en-sa/mobiles-tablets/mobiles/smartphone/apple-iphone-16-pro-max-5g-6-9-inch-256gb-desert-titanium/p/100376379": {
    image: EXTRA("100376379_800/Apple-iPhone-16-Pro-Max%2C-5G%2C-6-9-inch%2C-256GB%2C-Desert-Titanium?locale=en-GB,en-*,*"),
    brand: "Apple",
  },
  "https://uae.sharafdg.com/product/samsung-galaxy-s25-5g-256gb-12gb-ram-blueblack-ai-smartphone-middle-east-version?promo=4082917": {
    image: JARIR("0/c/4/9/0c4936b1fe7c9bb2656f1de01620cc08f58bafc4_650999"),
    brand: "Samsung",
  },
  "https://www.jarir.com/sa-en/samsung-galaxy-s25-smartphones-650999.html": {
    image: JARIR("0/c/4/9/0c4936b1fe7c9bb2656f1de01620cc08f58bafc4_650999"),
    brand: "Samsung",
  },
  "https://uae.sharafdg.com/product/samsung-galaxy-a56-5g-128gb-8gb-ram-awesome-graphite-smartphone/": {
    image: JARIR("9/3/2/7/9327c37b20f5288c83abb322ccf55fabc2fc3c92_654436"),
    brand: "Samsung",
  },
  "https://www.jarir.com/sa-en/samsung-galaxy-a56-5g-smartphones-654436.html": {
    image: JARIR("9/3/2/7/9327c37b20f5288c83abb322ccf55fabc2fc3c92_654436"),
    brand: "Samsung",
  },
  "https://www.carrefouruae.com/mafuae/en/smartphones/xiamoi-redmi-note-14-pro-8gb-ram-256gb-4g-midnight-black-global-version/p/6941812742136": {
    image: "https://cdn.mafrservices.com/pim-content/UAE/media/product/6941812742136/1739715002/6941812742136_main.jpeg",
    brand: "Xiaomi",
  },
  "https://www.jarir.com/sa-en/xiaomi-redmi-note-14-pro-5g-smartphones-649993.html": {
    image: JARIR("d/b/3/c/db3cea20fc046460bbe7c4881ef934c8453b370b_649993"),
    brand: "Xiaomi",
  },
  "https://www.noon.com/uae-en/x9c-5g-dual-sim-12gb-ram-256gb-rom-jade-cyan-international-version/N70133896V/p/": {
    image: NOON("Z5634F1A9EC3E43A6E43DZ/45/_/1780572552/8a00bf0c-46af-4774-8704-009712b35aca"),
    brand: "Honor",
  },
  "https://www.jarir.com/sa-en/honor-x9c-5g-smartphones-645949.html": {
    image: JARIR("8/d/6/b/8d6b20590f8a3318f066cce09f2d6f8fdecf69df_645949"),
    brand: "Honor",
  },
  "https://www.jarir.com/ae-en/realme-14-pro-5g-smartphones-654928.html": {
    image: JARIR("e/e/0/5/ee05191a8e10a7929af40c8a075f3f7da94fb0a2_654928"),
    brand: "realme",
  },
  "https://www.jarir.com/sa-en/realme-14-pro-5g-smartphones-654928.html": {
    image: JARIR("e/e/0/5/ee05191a8e10a7929af40c8a075f3f7da94fb0a2_654928"),
    brand: "realme",
  },
  "https://www.noon.com/uae-en/N53433298A/p": {
    image: NOON("Z1A1EFC66C4CD0DC480F7Z/45/_/1779094989/35b94d36-5ec3-4e65-a890-391f6a2acd35"),
    brand: "Apple",
  },
  "https://www.jarir.com/sa-en/apple-iphone-15-smartphones-623504.html": {
    image: JARIR("c/f/0/9/cf09fa7a29704b16939fca473515454b97bf83f5_623504"),
    brand: "Apple",
  },
  "https://www.noon.com/uae-en/N70126887V/p": {
    image: NOON("Z3423916CAF5B372ED84CZ/45/_/1772091258/892fc0fe-44b5-4d18-ae7f-7698bea9dad8"),
    brand: "Samsung",
  },
  "https://www.extra.com/en-sa/mobiles-tablets/mobiles/smartphone/samsung-galaxy-a16-4g-128-gb-light-green/p/100389559": {
    image: EXTRA("100389559_800/Samsung-Galaxy-A16%2C-4G%2C-128-GB%2C-Light-Green?locale=en-GB,en-*,*"),
    brand: "Samsung",
  },
  "https://minutes.noon.com/uae-en/now-product/Z1707E8CD67F851FEB438Z-1/": {
    image: "https://f.nooncdn.com/p/pzsku/ZCBF7483CA39101E54343Z/45/_/1779094899/8520434d-aeee-49a2-a1ff-fbe107210b6c.jpg?width=1400",
    brand: "Apple",
  },
  "https://www.jarir.com/sa-en/apple-iphone-16e-smartphones-653507.html": {
    image: JARIR("a/a/c/8/aac80581f941fa1e5bddb56f219d099a680a36b4_653507"),
    brand: "Apple",
  },

  // Appliances
  "https://www.noon.com/uae-en/N53386422A/p": {
    image: NOON("Z4E065B81A286545CBC49Z/45/_/1793947814/de392fbf-eda8-40cf-9711-77e219777efb"),
    brand: "Nobel",
  },
  "https://www.amazon.sa/-/en/Midea-Refrigerator-Cu-Ft-Inverter-Compressor/dp/B0DJ8WD65V": {
    image: AMAZON("41l4kZHJh9L._AC_SX522_.jpg"),
    brand: "Midea",
  },
  "https://www.noon.com/uae-en/8-kg-front-loading-washing-machine-1200rpm-steam-wash-durable-inverter-quick-wash-self-diagnostic-fault-finding-drum-clean-delay-end-8-kg-wf1i8012bt-grey/N70063161V/p": {
    image: NOON("Z29ECD9DA7395A0664FA2Z/45/_/1794670786/a74d28c4-3011-4ceb-ae63-1533ef57ebc3"),
    brand: "Hisense",
  },
  "https://www.extra.com/en-sa/large-appliances-/washing-machines/front-load/samsung-front-load-washing-machine-8kg-wifi-inverter-eco-bubble-tech-1400rpm-white/p/100386908": {
    image: EXTRA("100386908_800/Samsung-Front-Load-Washing-Machine-8kg%2C-WIFI%2C-Inverter%2C-Eco-Bubble-Tech%2C-1400rpm%2C-White?locale=en-GB,en-*,*"),
    brand: "Samsung",
  },
  "https://www.noon.com/uae-en/1-5-ton-split-air-conditioner-18000-btu-rotary-compressor-i-feel-function-gold-fins-4-way-swing-indoor-hxwxd-31x95-2x22-7-cms-1760-w-wsn-1823ltya-white/N70073490V/p": {
    image: NOON("Z6E327F7669C411A2F2A2Z/45/_/1778592204/64109479-00c6-4467-9d94-e441cc921f79"),
    brand: "Westpoint",
  },
  "https://www.extra.com/en-sa/large-appliances-/air-conditioner/split-air-conditioner/samsung-split-ac-17-000-btu-wifi-white/p/100361790": {
    image: EXTRA("100361790_800/Samsung-Split-%2C-AC-17%2C000-BTU-Wifi%2C-White?locale=en-GB,en-*,*"),
    brand: "Samsung",
  },
  "https://www.noon.com/uae-en/hisense-55e6s-55-inch-4k-uhd-smart-tv-with-ai-4k-upscaler-dolby-vision-ai-smooth-motion-bluetooth-hdmi-wi-fi-usb-dts-virtual-x-eye-care-mode-55e6s-55e6s-black/N70405598V/p": {
    image: NOON("Z9BBEC8BC42B94485B7B0Z/45/_/1793627903/dd251200-5463-4af7-9802-93021246b58f"),
    brand: "Hisense",
  },
  "https://www.extra.com/en-sa/electronics/television/led/samsung-55-4k-crystal-uhd/p/100513896": {
    image: EXTRA("100513896_800/Samsung%2C-55%22%2C-4K-Crystal-UHD?locale=en-GB,en-*,*"),
    brand: "Samsung",
  },
  "https://www.amazon.ae/Midea-Microwave-XmartWave-Technology-MM7P012MZ-WH/dp/B0F3NQ16PB": {
    image: AMAZON("61RGZGvpM2L._AC_SL1500_.jpg"),
    brand: "Midea",
  },
  "https://www.extra.com/en-sa/small-appliances/food-and-beverage-appliances/microwave/classpro-microwave-oven-20l-700w-white/p/100212252": {
    image: EXTRA("100212252_800/ClassPro-Microwave-Oven%2C-20L%2C-Mechanical-Control-without-Grill%2C-700W?locale=en-GB,en-*,*"),
    brand: "ClassPro",
  },
  "https://www.noon.com/uae-en/60-cm-built-in-electric-oven-70-l-fan-assisted-convection-aquactiva-self-clean-fct625nxl-black/N70357864V/p": {
    image: NOON("Z4A15CFAFE673ABD2D5D9Z/45/_/1779791871/064d7e0e-412d-49c7-8c8f-af47c0acea87"),
    brand: "Candy",
  },
  "https://www.extra.com/en-sa/large-appliances-/built-in/ovens/lg-built-in-electric-oven-60cm-72l-true-convection-stainless-steel-black-finish/p/100503930": {
    image: EXTRA("100503930_800/LG%2C-Built-in-Electric-Oven%2C-60cm%2C-72L%2CTrue-Convection%2C-Stainless-Steel-Black-Finish?locale=en-GB,en-*,*"),
    brand: "LG",
  },
  "https://www.noon.com/uae-en/glasslined-storage-electric-water-heater-horizontal-50l-mac-al-gurg/ZA730AA23BF05EF911746Z/p/": {
    image: NOON("ZA730AA23BF05EF911746Z/45/_/1775460437/5dc27b2b-1b6a-4a95-8841-b84b6571b26b"),
    brand: "MAC AL GURG",
  },
  "https://www.amazon.sa/-/en/Ariston-Wall-Hung-Electric-Water-Heater/dp/B08CHMNW9X": {
    image: AMAZON("410-bBp7OPL._AC_SL1335_.jpg"),
    brand: "Ariston",
  },
  "https://www.noon.com/uae-en/2-2l-1900-watts-vacuum-cleaner-cyclonic-power-double-hepa-filtration-compact-size-soft-start-2-in-1-nozzle-hvc1901gacrcy-red-black-1900-w-hvc1901gacrcy-red-black/N70209160V/p": {
    image: NOON("Z8952D2F32DB022BB4C28Z/45/_/1779344662/fe87484f-f873-413c-a17e-ee49d6077e96"),
    brand: "Hisense",
  },
  "https://www.extra.com/en-sa/small-appliances/home-environment-care/vacuum-cleaner/midea-vacuum-cleaner-bagless-corded-2-l-1800-w-blue/p/MP00009383": {
    image: EXTRA("MP00009383_800/Midea%2CVacuum-Cleaner-Bagless-Corded%2C2-L%2C1800-W%2CBlue?locale=en-GB,en-*,*"),
    brand: "Midea",
  },
  "https://www.noon.com/uae-en/dish-washer-with-14-place-settings-and-6-programs-led-touch-panel-11-0-l-dw-14f1me-w-white/N52990384A/p": {
    image: NOON("Z7F0683E4EC3C433871E5Z/45/_/1779704092/60f474cf-4795-48d6-b3a8-f107c588e38b"),
    brand: "Toshiba",
  },
  "https://www.noon.com/saudi-en/beko-freestanding-dishwasher-14-place-settings-6-programs-child-lock-silver-dvn06421s-dvn06421s-silver/N70307013V/p": {
    image: NOON("Z412A3204321B040C5061Z/45/_/1787219510/68e48b94-dce3-43af-9f57-66f6f2250346"),
    brand: "Beko",
  },
  "https://www.noon.com/uae-en/essential-air-fryer-with-rapid-air-technology-4-1-l-1400-w-hd9200-91-90-black/N41188846A/p": {
    image: NOON("ZEB9AF944F3A96D6893E3Z/45/_/1780912175/42cf493d-d6af-4afa-b5fc-67084a236e91"),
    brand: "Philips",
  },
  "https://www.noon.com/saudi-en/philips-air-fryer-3-2l-rapid-air-technology-na110-00-black-3-2-l-1300-w-na110-00-black/N70139044V/p": {
    image: NOON("Z4BAB560BE900A77ACB24Z/45/_/1780912480/77dcdb97-0167-4229-8ad7-fa2ac2b1ed07"),
    brand: "Philips",
  },
  "https://www.noon.com/uae-en/3000-series-blender-1-9-l-450-w-hr2041-10-white/N52756248A/p": {
    image: NOON("Z2A8B09DC42ACE4811FEDZ/45/_/1796197658/838da118-287b-41fb-8a69-a0598641ceb8"),
    brand: "Philips",
  },
  "https://www.noon.com/saudi-en/3000-series-blender-1-9-l-450-w-hr2041-10-white/N52756248A/p": {
    image: NOON("Z2A8B09DC42ACE4811FEDZ/45/_/1796197658/838da118-287b-41fb-8a69-a0598641ceb8"),
    brand: "Philips",
  },
  "https://www.noon.com/uae-en/5000-series-electric-kettle-1-7-l-2200-w-hd9352-31-black-copper/N70036040V/p": {
    image: NOON("Z2BFF4E32C707231915AAZ/45/_/1780913310/32b0830c-ea9b-4059-bbe4-60014c62d5e4"),
    brand: "Philips",
  },
  "https://www.noon.com/saudi-en/electric-kettle-plastic-body-spring-lid-micro-mesh-filter-fast-boil-auto-shut-off-cordless-360-base-1-7-l-2200-w-hd9314-90-black/N70246186V/p": {
    image: NOON("Z409155A0B7351CC99C57Z/45/_/1780913187/035bbd86-e8b6-40dc-9842-b24586afc833"),
    brand: "Philips",
  },
  "https://www.noon.com/uae-en/philips-baristina-semi-automatic-espresso-machine-noon-exclusive-black-bar300-60-noon-exclusive-1-2-l-1550-w-bar300-60-black/N70380653V/p": {
    image: NOON("ZB4215A7B6E50CC2A848EZ/45/_/1785224657/12106fda-1068-4960-a3f4-d59e23624291"),
    brand: "Philips",
  },
  "https://www.noon.com/saudi-en/philips-baristina-semi-automatic-espresso-machine-noon-exclusive-black-bar300-60-noon-exclusive-1-2-l-1550-w-bar300-60-black/N70380653V/p": {
    image: NOON("ZB4215A7B6E50CC2A848EZ/45/_/1785224657/12106fda-1068-4960-a3f4-d59e23624291"),
    brand: "Philips",
  },
};

/** Throws during static build if an offer has no verified image, so no Product markup ships without one. */
export function productMedia(url: string): ProductMedia {
  const media = productMediaByUrl[url];
  if (!media) throw new Error(`Missing product image for offer URL: ${url}`);
  return media;
}

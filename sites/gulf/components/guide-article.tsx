import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { articleJsonLd, faqJsonLd } from "@/lib/seo";
import type { GuideBlock, GuidePage } from "@/content/types";

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case "p":
      return <p>{block.text}</p>;
    case "bullets":
      return (
        <ul className="bullets">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {block.head.map((h, i) => (
                    <th key={h} className={i === 0 ? undefined : "num"}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={`${ri}-${row[0]}`}>
                    {row.map((cell, ci) => (
                      <td key={ci} className={ci === 0 ? undefined : "num"}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? (
            <p className="small" style={{ marginTop: 6 }}>
              {block.note}
            </p>
          ) : null}
        </>
      );
    case "note":
      return <div className="note-box">{block.text}</div>;
    case "links":
      return (
        <div className="chip-row">
          {block.items.map((item) => (
            <Link className="chip" key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      );
    case "node":
      return <>{block.node}</>;
    default:
      return null;
  }
}

/** Shared body for all topic pages. Same layout and ad slots as the rest of the site. */
export function GuideArticle({ page }: { page: GuidePage }) {
  const adAfter = page.adAfterSection ?? 1;
  const adSlot = page.adSlot ?? "goldPage";

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: page.h1,
            description: page.metaDescription,
            path: `/${page.path}/`,
          }),
          faqJsonLd(page.faqs),
          ...(page.jsonLd ?? []),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={page.crumbs} />
        <div className="page-head">
          {page.badge ? <span className="badge">{page.badge}</span> : null}
          <h1>{page.h1}</h1>
          <p className="lede">{page.lede}</p>
          {page.updatedLabel ? (
            <span className="updated">
              <span className="dot" aria-hidden="true" /> آخر تحديث: {page.updatedLabel}
            </span>
          ) : null}
        </div>

        {page.sections.map((section, si) => (
          <section key={section.heading ?? `section-${si}`} aria-label={section.heading}>
            {section.heading ? <h2>{section.heading}</h2> : null}
            {section.blocks.map((block, bi) => (
              <Block key={bi} block={block} />
            ))}
            {si === adAfter ? <AdSlot slot={adSlot} /> : null}
          </section>
        ))}

        {page.offers.map((offer) => (
          <OfferLink
            key={`${offer.key}-${offer.country}`}
            offerKey={offer.key}
            country={offer.country}
            label={offer.label}
            productName={offer.productName}
            variant={offer.variant}
          />
        ))}

        <h2>أسئلة شائعة</h2>
        {page.faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <h2>صفحات مرتبطة</h2>
        <div className="section-links">
          {page.related.map((item) => (
            <Link className="tile" key={item.href} href={item.href}>
              <strong>{item.label}</strong>
              <span>اقرأ المزيد</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

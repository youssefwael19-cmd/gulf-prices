import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { GuideArticle } from "@/components/guide-article";
import { getGuidePage, guidePages } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return guidePages.map((p) => ({ slug: p.path.split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getGuidePage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${page.path}/`,
    keywords: page.keywords,
  });
}

export default async function GuideRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = getGuidePage(slug);
  if (!page) notFound();
  return <GuideArticle page={page} />;
}

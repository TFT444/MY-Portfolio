import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import CaseStudyView from "@/components/CaseStudy";

const SITE = "https://tanvirfarhad.vercel.app";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  const title = `${cs.name} Case Study | Tanvir Farhad`;
  const description = cs.oneLiner;
  const url = `${SITE}/projects/${cs.slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${cs.slug}` },
    openGraph: { title, description, url, type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: cs.name,
        description: cs.oneLiner,
        codeRepository: cs.github,
        author: { "@id": `${SITE}/#person` },
        about: cs.classification,
        keywords: cs.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/#projects` },
          { "@type": "ListItem", position: 3, name: cs.name, item: `${SITE}/projects/${cs.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyView cs={cs} />
    </>
  );
}

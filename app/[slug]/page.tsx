import type { Metadata } from "next";
import { getPage, PAGE_FILES } from "../pages";

export function generateStaticParams() {
  return PAGE_FILES.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  return { title: page.title };
}

export default async function PortalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);
  return <div dangerouslySetInnerHTML={{ __html: page.html }} />;
}

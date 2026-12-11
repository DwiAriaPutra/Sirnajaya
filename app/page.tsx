import type { Metadata } from "next";
import { getPage } from "./pages";

export async function generateMetadata(): Promise<Metadata> {
  const { title } = await getPage("beranda_desa_sirnajaya_desktop");
  return { title: title.replace(/&amp;/g, "&").replace(/&mdash;/g, "—") };
}

export default async function HomePage() {
  const page = await getPage("beranda_desa_sirnajaya_desktop");
  return <div dangerouslySetInnerHTML={{ __html: page.html }} />;
}

import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";

export const PAGE_FILES = [
  "beranda_desa_sirnajaya_desktop",
  "data_desa_desa_sirnajaya",
  "ekowisata_desa_sirnajaya",
  "kontak_desa_sirnajaya",
  "pemerintahan_desa_sirnajaya",
  "potensi_wisata_desa_sirnajaya",
  "profil_desa_desa_sirnajaya",
  "umkm_desa_sirnajaya",
] as const;

const fileBySlug: Map<string, string> = new Map(PAGE_FILES.map((file) => [file, `${file}.html`]));
const pathByFile = new Map(PAGE_FILES.map((file) => [`${file}.html`, `/${file}`]));

export async function getPage(slug: string) {
  const fileName = fileBySlug.get(slug);
  if (!fileName) notFound();

  const source = await readFile(path.join(process.cwd(), "test", fileName), "utf8");
  const title = source.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "Desa Sirnajaya";
  const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1];
  if (body === undefined) notFound();

  const html = body
    .replace(/((?:href|src)=")([^"#]+\.html)(#[^"]*)?(")/gi, (_match, before: string, file: string, fragment: string | undefined, after: string) => `${before}${pathByFile.get(file) ?? `/${file.replace(/\.html$/i, "")}`}${fragment ?? ""}${after}`)
    .replace(/((?:src|href)=")(?!https?:|mailto:|tel:|#|\/)([^"]+)(")/gi, (_match, before: string, asset: string, after: string) => `${before}/${asset}${after}`);

  return { title, html };
}



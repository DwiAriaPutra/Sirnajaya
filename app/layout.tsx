import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal Resmi Desa Sirnajaya",
  description: "Portal resmi informasi publik Desa Sirnajaya, Kecamatan Karangjaya, Kabupaten Tasikmalaya.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Gelasio:wght@600;700&family=PT+Sans:wght@400;700&family=Red+Hat+Mono:wght@500&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet" />
        <style>{`.material-symbols-outlined { display: inline-block; width: 1em; height: 1em; line-height: 1 !important; box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle; }`}</style>
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">{children}</body>
    </html>
  );
}

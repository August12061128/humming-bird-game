import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://humming-bird-game.tangy-bass-2217.chatgpt.site";
const base = new URL(siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`);
const title = "Humming Bird — A 2D Psychological Horror Game";
const description = "The final exam is over. Senior year is not. Enter a seven-storey school built from memory and obsession, and uncover the truth behind the loop.";

export const metadata: Metadata = {
  metadataBase: base,
  title,
  description,
  icons: {
    icon: new URL("media/poster.png", base).toString(),
    shortcut: new URL("media/poster.png", base).toString(),
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: new URL("og.png", base).toString(), width: 1717, height: 916, alt: "Humming Bird game social preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL("og.png", base).toString()],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

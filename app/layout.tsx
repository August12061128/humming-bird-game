import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://humming-bird-game.tangy-bass-2217.chatgpt.site";
const base = new URL(siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`);
const title = "Humming Bird｜蜂鸟";
const description = "高考结束了，高三却没有结束。进入由记忆与执念构成的七层教学楼，寻找逃离循环的真相。";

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
    images: [{ url: new URL("og.png", base).toString(), width: 1732, height: 908, alt: "Humming Bird 游戏分享封面" }],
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
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

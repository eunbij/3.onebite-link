import type { Metadata } from "next";
import "./globals.css";
import FolderProvider from "@/components/FolderProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description = "마음에 드는 링크를 폴더별로 모아두고 한입에 꺼내 보는 북마크 서비스";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "한입 링크", template: "%s | 한입 링크" },
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "한입 링크",
    title: "한입 링크",
    description,
    images: [
      { url: "/thumbnail.png", width: 2400, height: 1260, alt: "한입 링크" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "한입 링크",
    description,
    images: ["/thumbnail.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <FolderProvider>{children}</FolderProvider>
      </body>
    </html>
  );
}

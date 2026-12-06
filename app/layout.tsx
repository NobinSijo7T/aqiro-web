import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || undefined;

const title = "AQIRO - Your Desktop, One Search Away";
const description =
  "A lightweight Rust-powered desktop search launcher for Windows and Linux. Find apps, files, web results and document content with local OCR and semantic search.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title,
  description,
  keywords: [
    "AQIRO",
    "desktop search launcher",
    "Rust launcher",
    "Windows launcher",
    "Linux launcher",
    "local OCR",
    "semantic search",
    "open source launcher",
  ],
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "AQIRO",
    images: [
      {
        url: "/assets/showcase/1.png",
        width: 1920,
        height: 1080,
        alt: "AQIRO desktop search launcher showing universal search, Intelli Search, and quick actions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/showcase/1.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="m-0 bg-[#1E1E1E] text-[#FBF9F3] antialiased">
        {children}
      </body>
    </html>
  );
}

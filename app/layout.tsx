import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://malrikthemad.github.io/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Orbital Explorer Field Test — Black Candle Lab 01",
  description:
    "Move the Orbital Explorer through a neon 3D lab and orbit the camera on desktop or mobile.",
  icons: {
    icon: `${basePath}/candlewick.png`,
    shortcut: `${basePath}/candlewick.png`,
  },
  openGraph: {
    title: "Orbital Explorer Field Test",
    description:
      "Black Candle Lab 01 — a mobile-first 3D ship prototype.",
    images: [
      {
        url: `${basePath}/Candlewick/candlewick1.png`,
        width: 200,
        height: 190,
        alt: "Black Candle Lab artwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbital Explorer Field Test",
    description:
      "Black Candle Lab 01 — a mobile-first 3D ship prototype.",
    images: [`${basePath}/Candlewick/candlewick1.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

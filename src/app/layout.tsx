import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.azzurrohotels.com"),
  title: `Pod Hotel near Darling Harbour from $${site.fromPrice} | Azzurro`,
  description:
    "Curtained pod beds and private rooms, a 4 minute walk from Darling Harbour. Free chef-cooked dinner every night. See live prices for your dates.",
  openGraph: { type: "website", locale: "en_AU", siteName: "Azzurro Hotels" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={poppins.className}>
      <body>{children}</body>
    </html>
  );
}

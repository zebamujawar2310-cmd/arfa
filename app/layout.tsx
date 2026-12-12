import type { Metadata } from "next";
import { StoreProvider } from "@/components/store-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ARFA Jewels — Jewellery for the moments that matter", template: "%s | ARFA Jewels" },
  description: "Discover ARFA: thoughtful mangalsutras, bangles, rings, earrings and necklaces for the many versions of you.",
  applicationName: "ARFA Jewels",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>;
}

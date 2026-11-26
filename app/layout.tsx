import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";
const display = Baloo_2({ subsets: ["latin"], weight: ["600", "800"], variable: "--f-display" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-body" });
export const metadata: Metadata = { title: "You're invited! Monit turns 5", description: "Monit Jangid's 5th birthday party" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FFF3D6" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${display.variable} ${body.variable}`}>{children}</body></html>;
}

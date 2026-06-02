import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA // Weather + News Dashboard",
  description: "An ultra-premium, cinematic single-page Weather and News Dashboard designed with luxury minimal aesthetics and live global feeds.",
  keywords: "weather dashboard, luxury ui, news feed, single page application, minimal design, nextjs, react, gsap, framer motion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="relative min-h-screen transition-colors duration-500 overflow-x-hidden selection:bg-[oklch(0.72_0.12_85)]/30 selection:text-white select-none">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MouseFollower from "@/components/MouseFollower";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SetteStudios - Premium Landing Pages",
  description:
    "Landing Pages designed to impress. Built to convert. Premium creative studio crafting high-end digital experiences.",
  keywords: [
    "landing pages",
    "premium design",
    "web development",
    "creative studio",
    "SetteStudios",
  ],
  openGraph: {
    title: "SetteStudios - Premium Landing Pages",
    description:
      "Landing Pages designed to impress. Built to convert.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="bg-[#120D06] text-[#F4F4F2] antialiased">
        <LenisProvider>
          <MouseFollower />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, DM_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["700", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "St. Elizabeth Girls Senior School Morpus | Best Girls School in West Pokot",
  description: "St. Elizabeth Girls Senior School Morpus — the premier C3 public girls boarding school in West Pokot County, Kenya. A sanctuary for dreamers, a launchpad for leaders.",
  keywords: [
    "Best Girls School in West Pokot",
    "C3 Senior School Kenya",
    "St Elizabeth Morpus",
    "girls boarding school Kenya",
    "West Pokot education",
    "Kipkomo girls school",
    "St Elizabeth Girls Senior School"
  ],
  openGraph: {
    title: "St. Elizabeth Girls Senior School Morpus",
    description: "Where Resilience Meets Excellence. West Pokot's sanctuary for girl-children.",
    url: "https://stelizabethmorpus.ac.ke",
    siteName: "St. Elizabeth Girls Senior School Morpus",
    locale: "en_KE",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} antialiased min-h-screen flex flex-col`}
      >
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

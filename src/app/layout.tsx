import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatWidget from "@/components/AIChatWidget";
import { PageTransitionProvider } from "@/components/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const sora = Sora({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Nexara — AI Agents That Get Work Done",
  description:
    "Nexara is the AI agent operating system: describe a goal in plain English, launch autonomous agents, and watch results roll in on a live analytics dashboard.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="grain bg-[#06060a] font-sans text-white antialiased">
        <SmoothScroll>
          <PageTransitionProvider>
            <CustomCursor />
            <Navbar />
            {children}
            <Footer />
            <AIChatWidget />
          </PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}

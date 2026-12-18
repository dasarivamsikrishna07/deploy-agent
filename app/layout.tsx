import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import "./globals.css";

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const DESCRIPTION =
  "Ask an AI agent about Vamsi Krishna Dasari's experience, projects and skills. Built with eve and Next.js on Vercel.";

export const metadata: Metadata = {
  title: "Ask Vamsi · AI agent",
  description: DESCRIPTION,
  openGraph: {
    title: "Ask Vamsi · AI agent",
    description: DESCRIPTION,
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a1120" };

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html className={cn(sans.variable, mono.variable, display.variable)} lang="en">
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { EnquiryModalProvider } from "@/components/EnquiryModalContext";
import { EnquiryModal } from "@/components/EnquiryModal";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ANSH-P INDUSTRIES | CNC EPE Foam Cutting & Protective Packaging",
  description:
    "ANSH-P INDUSTRIES provides computer-controlled CNC EPE foam cutting, custom protective inserts, industrial product compartments, wooden boxes, and hard plastic carry cases.",
  keywords: [
    "ANSH-P INDUSTRIES",
    "CNC EPE foam cutting",
    "custom protective foam inserts",
    "industrial packaging",
    "wooden box with foam insert",
    "hard plastic carry case",
  ],
  openGraph: {
    title: "ANSH-P INDUSTRIES | Your Design. Our Precision.",
    description:
      "Computer-controlled CNC spindle cutting for customized EPE foam shapes, profiles, and protective inserts.",
    type: "website",
    locale: "en_IN",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans selection:bg-copper/20 selection:text-charcoal">
        <EnquiryModalProvider>
          {children}
          <EnquiryModal />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}

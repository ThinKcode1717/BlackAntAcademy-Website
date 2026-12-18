import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { LangProvider } from "@/i18n/lang-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AntyFloat } from "@/components/shared/anty-float";
import { MobileCtaBar } from "@/components/shared/mobile-cta-bar";
import { buildMetadata } from "@/lib/seo";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${anton.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body>
        <ThemeProvider>
          <LangProvider>
            <Navbar />
            <main className="min-h-screen pb-24 pt-20 md:pb-0 md:pt-24">
              {children}
            </main>
            <Footer />
            <AntyFloat />
            <MobileCtaBar />
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Resolve absolute URLs for OG/Twitter cards.
// NEXT_PUBLIC_APP_URL is set manually; VERCEL_URL is injected automatically by Vercel.
const appUrl =
  process.env.NEXT_PUBLIC_APP_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  applicationName: "PrintGuard AI",
  title: {
    default: "PrintGuard AI",
    template: "%s | PrintGuard AI",
  },
  description:
    "Plataforma enterprise para monitoramento de impressoras, gestão de estoque de toners, controle de cotas de impressão e insights com IA.",
  keywords: [
    "gestão de impressão",
    "monitoramento de impressoras",
    "estoque de toner",
    "cotas de impressão",
    "ESG",
    "IA insights",
    "PrintGuard",
  ],
  robots: {
    // Private enterprise app — no public indexing
    index: false,
    follow: false,
  },
  openGraph: {
    type: "website",
    title: "PrintGuard AI",
    description:
      "Plataforma enterprise para monitoramento de impressoras e insights com IA.",
    siteName: "PrintGuard AI",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <TooltipProvider delay={200}>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

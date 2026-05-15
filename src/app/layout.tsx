import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Ignacio Pisera | Desarrollo Web",
    template: "Ignacio Pisera | %s",
  },
  description:
    "Desarrollo landing pages, sitios web, ecommerce, automatizaciones y productos digitales con foco en claridad, rendimiento y conversion.",
  keywords: [
    "desarrollo web",
    "landing page",
    "nextjs",
    "react",
    "ecommerce",
    "automatizacion",
    "freelance",
    "seo tecnico",
  ],
  authors: [{ name: "Ignacio Pisera" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Ignacio Pisera | Desarrollo Web",
    description:
      "Productos digitales rapidos, claros y listos para crecer. Desarrollo freelance con foco en resultado.",
    siteName: "Ignacio Pisera",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ignacio Pisera | Desarrollo Web",
    description: "Landing pages, sistemas y automatizaciones con criterio de producto y ejecucion prolija.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#101522" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

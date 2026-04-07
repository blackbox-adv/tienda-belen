import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { db } from "@/lib/db";

export async function generateMetadata(): Promise<Metadata> {
  let settings: { key: string; value: string }[] = [];
  try {
    settings = await db.siteSettings.findMany();
  } catch (err) {
    console.error("Error fetching site settings for metadata:", err);
  }
  
  const settingsMap: Record<string, string> = {};
  settings.forEach(s => {
    settingsMap[s.key] = s.value;
  });

  const title = settingsMap.seo_title || "Distribuidora Belén | Camas y Colchones de Alta Calidad";
  const description = settingsMap.seo_description || "Distribuidora Belén - Tu descanso, nuestra pasión. Camas propias y colchones Paraíso de la más alta calidad para un sueño reparador.";
  const keywords = settingsMap.seo_keywords ? settingsMap.seo_keywords.split(',').map(k => k.trim()) : ["camas", "colchones", "Paraíso", "Distribuidora Belén", "muebles", "descanso"];

  return {
    title,
    description,
    keywords,
    icons: {
      icon: "/favicon.ico",
    },
    openGraph: {
      title: title.split('|')[0].trim(),
      description,
      type: "website",
      siteName: "Distribuidora Belén",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: "/",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

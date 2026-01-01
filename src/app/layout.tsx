import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Waqas Irshad | Flutter App Developer Portfolio",
  description: "Portfolio of Waqas Irshad, an experienced Flutter App Developer specializing in building high-quality, scalable mobile applications with Firebase and Clean Architecture.",
  keywords: ["Flutter Developer", "Mobile App Developer", "Waqas Irshad", "Portfolio", "Firebase", "Dart", "iOS", "Android"],
  authors: [{ name: "Waqas Irshad" }],
  openGraph: {
    title: "Waqas Irshad | Flutter App Developer",
    description: "Building scalable mobile applications with Flutter.",
    type: "website",
    url: "https://waqas.dev", // Placeholder
    siteName: "Waqas Irshad Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-neutral-950 text-gray-900 dark:text-gray-100 flex flex-col min-h-screen transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}

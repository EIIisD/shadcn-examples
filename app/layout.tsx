import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import GoogleAnalyticsInit from "@/lib/ga";
import { ThemeProvider } from "next-themes";
import localFont from "next/font/local";

const canela = localFont({
  src: [
    {
      path: "../public/fonts/Canela-Thin.otf",
      weight: "100",
      style: "normal"
    },
    {
      path: "../public/fonts/Canela-ThinItalic.otf",
      weight: "100",
      style: "italic"
    },
    {
      path: "../public/fonts/Canela-Light.otf",
      weight: "300",
      style: "normal"
    },
    {
      path: "../public/fonts/Canela-LightItalic.otf",
      weight: "300",
      style: "italic"
    },
    {
      path: "../public/fonts/Canela-Regular.otf",
      weight: "400",
      style: "normal"
    },
    {
      path: "../public/fonts/Canela-RegularItalic.otf",
      weight: "400",
      style: "italic"
    },
    {
      path: "../public/fonts/Canela-Medium.otf",
      weight: "500",
      style: "normal"
    },
    {
      path: "../public/fonts/Canela-MediumItalic.otf",
      weight: "500",
      style: "italic"
    },
    {
      path: "../public/fonts/Canela-Bold.otf",
      weight: "700",
      style: "normal"
    },
    {
      path: "../public/fonts/Canela-BoldItalic.otf",
      weight: "700",
      style: "italic"
    },
    {
      path: "../public/fonts/Canela-Black.otf",
      weight: "900",
      style: "normal"
    },
    {
      path: "../public/fonts/Canela-BlackItalic.otf",
      weight: "900",
      style: "italic"
    }
  ],
  display: "block",
  variable: "--font-canela"
});

const cursorGothic = localFont({
  src: [
    {
      path: "../public/fonts/CursorGothic-Regular.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../public/fonts/CursorGothic-Italic.woff2",
      weight: "400",
      style: "italic"
    },
    {
      path: "../public/fonts/CursorGothic-Bold.woff2",
      weight: "700",
      style: "normal"
    },
    {
      path: "../public/fonts/CursorGothic-BoldItalic.woff2",
      weight: "700",
      style: "italic"
    }
  ],
  display: "block",
  variable: "--font-gothic"
});

export const metadata: Metadata = {
  title: "Shadcnexamples: Shadcn UI Components and Blocks",
  description:
    "Shadcn UI examples, components, and blocks. Built with Tailwind CSS, Shadcn/ui, Next.js, React, Vue.js. Typescript compatible."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${canela.variable} ${cursorGothic.variable}`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased">
        <ThemeProvider defaultTheme="light" attribute="class" disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === "production" ? <GoogleAnalyticsInit /> : null}
      </body>
    </html>
  );
}

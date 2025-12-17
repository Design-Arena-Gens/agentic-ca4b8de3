import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Web Dev Courses · Build Production Apps",
  description:
    "Cohort-based web development courses covering modern frontend, full-stack, and AI-powered workflows with real-world projects.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Web Dev Courses · Build Production Apps",
    description:
      "Join structured learning paths, work with industry mentors, and ship real projects with Next.js, React, and modern tooling.",
    url: "https://agentic-ca4b8de3.vercel.app",
    siteName: "Web Dev Courses",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Dev Courses · Build Production Apps",
    description:
      "Learn modern web development through guided cohorts, real projects, and mentorship.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

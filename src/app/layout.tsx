import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prakash Ethakota | AI/ML Student & Developer",
  description:
    "Interactive 3D developer portfolio of Prakash Ethakota — AI/ML Student & Developer turning ideas into intelligent solutions with Python, Java, C, and modern web technologies.",
  keywords: [
    "Prakash Ethakota",
    "AI/ML Student",
    "Developer Portfolio",
    "Python",
    "Java",
    "C",
    "Machine Learning",
  ],
  authors: [{ name: "Prakash Ethakota" }],
  openGraph: {
    title: "Prakash Ethakota | AI/ML Student & Developer",
    description:
      "Turning ideas into intelligent solutions with Python, Java, and C. Explore interactive 3D visuals, periodic-table skills, and projects.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prakash Ethakota | AI/ML Student & Developer",
    description:
      "Interactive 3D developer portfolio of Prakash Ethakota — AI/ML Student & Developer.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#050508] text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Nunito, Playfair_Display } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SH FAXRIDDINOVA | @ai_samarkand",
  description:
    "Автор видео Reels. Ai orqali siz xoxlagan video, logotiplar va brend rivojlantirish xizmatlari.",
  keywords: [
    "AI Samarkand",
    "Reels",
    "Logotiplar",
    "Brend rivojlantirish",
    "AI video",
  ],
  openGraph: {
    title: "SH FAXRIDDINOVA | @ai_samarkand",
    description: "Ai orqali video, logotiplar va brend rivojlantirish",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${nunito.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full bg-[#fff5f9] text-[#5c3d4e] antialiased">
        {children}
      </body>
    </html>
  );
}

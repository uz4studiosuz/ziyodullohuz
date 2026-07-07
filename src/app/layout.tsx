import type { Metadata } from "next";
import { Alex_Brush, Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const alexBrush = Alex_Brush({
  weight: "400",
  variable: "--font-cursive",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salimov Ziyodulloh - Portfolio",
  description: "Dasturchi Salimov Ziyodullohning shaxsiy portfolio sayti. IT, Figma, Google va Gemini texnologiyalari.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${alexBrush.variable} ${bebasNeue.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-black font-sans selection:bg-neutral-200">
        {children}
      </body>
    </html>
  );
}

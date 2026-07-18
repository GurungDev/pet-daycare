import type { Metadata } from "next";
import { Caveat, Nunito, Varela_Round } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const varela = Varela_Round({
  variable: "--font-varela",
  subsets: ["latin"],
  weight: "400",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "pet care | Family Environment Care",
  description:
    "Because they are not just pets, they are family. Safe, loving home-like care for dogs and cats — we speak English & German.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${varela.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col meadow-wash">{children}</body>
    </html>
  );
}

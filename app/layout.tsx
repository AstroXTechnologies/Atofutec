import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ 
  subsets: ["latin"], 
  variable: "--font-syne", 
  weight: ["400", "500", "600", "700", "800"] 
});

export const metadata: Metadata = {
  title: "ATOFUTEC | African Luxury & Tech",
  description: "Books, Fashion, and Technology rooted in Story.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${syne.variable} antialiased`}>
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
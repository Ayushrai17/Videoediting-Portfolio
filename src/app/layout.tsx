import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Ayush Rai | Video Editor & Visual Designer",
  description: "Cinematic digital experiences, video editing, and motion graphics portfolio by Ayush Rai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased bg-[#0b0b0b] min-h-screen selection:bg-[#ff7a18] selection:text-black`}>
        {children}
      </body>
    </html>
  );
}

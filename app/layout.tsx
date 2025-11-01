import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Video Creator - Professional Cinematography",
  description: "Create stunning product videos with automated professional cinematography",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}

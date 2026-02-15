import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Batch Alt-Text Generator",
  description: "Upload image batches and generate accurate, descriptive alt-text for accessibility compliance and SEO optimization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen">{children}</body>
    </html>
  );
}
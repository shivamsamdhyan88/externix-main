import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Externix Informatics | World-Class BPO Solutions",
  description:
    "Transform your operations with world-class BPO solutions. We deliver excellence in customer service, data management, and process optimization.",
  keywords:
    "BPO, business process outsourcing, customer service, data management, call center, IT help desk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

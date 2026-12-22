import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pooja Kalve | Aspiring Data Analyst",
  description:
    "Portfolio of Pooja Kalve, an aspiring Data Analyst working with Python, SQL, data analytics, interactive dashboards, and machine-learning fundamentals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "ThreadSpark - Grow faster on Threads",
  description: "Gamified growth, reply analytics, and engagement helpers built for Threads creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

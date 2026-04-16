import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ihatepdf",
  description: "A fast, private PDF toolkit that runs locally in your browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

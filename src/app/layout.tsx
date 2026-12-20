import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TalkProof — Evidence for the things we hear",
  description:
    "Turn conversations into evidence-linked fact checks with TalkProof.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammed Basith | Computer Vision & Biomedical AI",
  description:
    "Academic portfolio of Muhammed Basith, focused on computer vision, medical imaging, graph learning, and trustworthy biomedical AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

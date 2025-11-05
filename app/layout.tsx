import "@/app/globals.css";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";

const font = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: "Dayflow Agent",
  description:
    "Personal scheduling and task assistant that keeps your work and reminders organized."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}

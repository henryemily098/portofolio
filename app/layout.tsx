import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rasyid Ridlo | Portofolio",
  description: "Mahasiswa Informatika Telkom University dan pengembang aplikasi web.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}

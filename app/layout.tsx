import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/Navbar";

export const metadata: Metadata = {
  title: "Official Karnataka State Portal",
  description: "Gateway to the culture, heritage, and services of Karnataka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <Navbar />
        <main>{children}</main>
        <footer className="p-8 bg-slate-900 text-white text-center">
          © 2025 Government of Karnataka | Information & Public Relations
        </footer>
      </body>
    </html>
  );
}
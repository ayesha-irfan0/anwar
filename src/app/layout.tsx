import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ArtSpace",
  description: "A modern gallery showcasing contemporary art",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-white border-b">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="font-extrabold text-2xl text-indigo-600">ArtSpace</h1>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-indigo-600">Home</Link>
              <Link href="/about" className="hover:text-indigo-600">About</Link>
              <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}

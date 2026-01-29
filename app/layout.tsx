import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Tools",
  description:
    "Smart tools and study guides for students: calculators, planners, and practical resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link href="/" className="font-bold tracking-tight text-lg">
              Student Tools
            </Link>

            <nav className="flex items-center gap-5 text-sm text-gray-700">
              <Link href="/" className="hover:text-black">
                Home
              </Link>
              <Link href="/blog" className="hover:text-black">
                Blog
              </Link>
              <Link href="/tools" className="hover:text-black">
                Tools
              </Link>
            </nav>
          </div>
        </header>

        {/* Page */}
        {children}

        {/* Footer */}
        <footer className="border-t">
          <div className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Student Tools. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}

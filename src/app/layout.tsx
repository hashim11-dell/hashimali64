import "./globals.css";

export const metadata = {
  title: "National Multi-Trade Company",
  description: "Professional Business Website using Next.js 15 + Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-red-700 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🌍 National Multi-Trade Co.</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-red-700 text-white p-4 text-center">
          © {new Date().getFullYear()} National Multi-Trade Company. All rights reserved.
        </footer>
      </body>
    </html>
  );
}

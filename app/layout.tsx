import "./globals.css";
import ReduxProvider from "@/store/provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-gray-50">
      <body className="bg-gray-50 text-gray-900">
        <ReduxProvider>
          {/* 🔝 HEADER */}
          <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
              {/* 🔷 Logo + Title */}
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl shadow-md group-hover:scale-105 transition">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
                    alt="logo"
                    className="w-5 h-5"
                  />
                </div>
                <h1 className="text-lg font-semibold tracking-tight group-hover:text-indigo-600 transition">
                  Product Dashboard
                </h1>
              </div>

              {/* 🔹 Navigation */}
              <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
                <span className="hover:text-indigo-600 cursor-pointer transition">
                  Dashboard
                </span>
                <span className="hover:text-indigo-600 cursor-pointer transition">
                  Products
                </span>
                <span className="hover:text-indigo-600 cursor-pointer transition">
                  Analytics
                </span>
              </nav>

              {/* 🔹 Right side */}
              <div className="flex items-center gap-4">
                <span className="hidden sm:block text-sm text-gray-500">
                  Admin Panel
                </span>

                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white font-semibold shadow">
                  A
                </div>
              </div>
            </div>
          </header>

          {/* 📦 MAIN */}
          <main className="max-w-7xl mx-auto px-6 py-6 min-h-[80vh]">
            {children}
          </main>

          {/* 🔻 FOOTER */}
          <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 mt-10 border-t border-gray-700">
            <div className="max-w-7xl mx-auto px-6 py-10">
              {/* Top Section */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Brand */}
                <div className="flex items-center gap-3">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
                    className="w-8 h-8"
                  />
                  <span className="font-semibold text-white text-lg">
                    Product Dashboard
                  </span>
                </div>

                {/* Links */}
                <div className="flex gap-6 text-sm">
                  <span className="hover:text-white cursor-pointer transition">
                    Privacy
                  </span>
                  <span className="hover:text-white cursor-pointer transition">
                    Terms
                  </span>
                  <span className="hover:text-white cursor-pointer transition">
                    Support
                  </span>
                </div>

                {/* Socials */}
                <div className="flex gap-4 text-lg">
                  <span className="hover:text-white cursor-pointer transition">
                    🌐
                  </span>
                  <span className="hover:text-white cursor-pointer transition">
                    🐦
                  </span>
                  <span className="hover:text-white cursor-pointer transition">
                    💼
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-700 my-6"></div>

              {/* Bottom */}
              <p className="text-center text-sm text-gray-400">
                © {new Date().getFullYear()} Product Dashboard. All rights
                reserved.
              </p>
            </div>
          </footer>
        </ReduxProvider>
      </body>
    </html>
  );
}

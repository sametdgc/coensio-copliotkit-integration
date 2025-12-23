import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as requested/standard
import "./globals.css";
import { CopilotWrapper } from "@/components/CopilotWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Assessment Platform",
  description: "Mock Assessment Platform with CopilotKit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CopilotWrapper>
          <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    AssessAI
                  </span>
                </div>
                <nav className="flex gap-6 text-sm font-medium text-slate-600">
                  <a href="/" className="hover:text-blue-600 transition-colors">
                    Dashboard
                  </a>
                  <a
                    href="/assessments"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Assessments
                  </a>
                  <a
                    href="/billing"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Billing
                  </a>
                  <a
                    href="/settings"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Settings
                  </a>
                </nav>
              </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
          </div>
        </CopilotWrapper>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Riptide Esports",
  description: "Riptide Esports - Dominate the Current",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 gradient-bg">
        <div className="relative min-h-screen">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_60%),_radial-gradient(circle_at_bottom,_rgba(59,130,246,0.25),_transparent_60%)] opacity-70" />
          <div className="relative z-10 flex min-h-screen flex-col">
            <header className="border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-md">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-cyan-400/10 ring-1 ring-cyan-400/50 flex items-center justify-center">
                    <span className="text-lg font-bold text-cyan-300">R</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-slate-100">
                      Riptide Esports
                    </p>
                    <p className="text-xs text-slate-400">Dominate the Current</p>
                  </div>
                </div>
                <nav className="flex items-center gap-4 text-sm">
                  <a href="/" className="text-slate-300 hover:text-cyan-300 transition-colors">
                    Home
                  </a>
                  <a
                    href="/roster"
                    className="text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    Roster
                  </a>
                  <a
                    href="/admin"
                    className="text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    Admin
                  </a>
                </nav>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-slate-800/60 bg-slate-950/80">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs text-slate-500">
                <span>© {new Date().getFullYear()} Riptide Esports. All rights reserved.</span>
                <span className="text-slate-600">
                  Built with Next.js, Tailwind, and shadcn-style UI.
                </span>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Инвентарь лаборатории",
  description:
    "Каталог оборудования IT-лаборатории с поиском, фильтрацией, сортировкой и закладками",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 antialiased">
        <header className="border-b border-slate-200 bg-white shadow-xs">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-indigo-600"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white"
              >
                IT
              </span>
              <span>Инвентарь лаборатории</span>
            </Link>

            <nav aria-label="Основная навигация" className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/"
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                Каталог
              </Link>
              <Link
                href="/about"
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                О проекте
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-1 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:px-6">
            <p className="font-medium text-slate-800">
              Соловьев Риад Хикметович · Группа 02-24
            </p>
            <p className="text-xs text-slate-500">
              Инвентарь IT-лаборатории · Поток 14:00 (Вариант 2)
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-xs">
      <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/20">
        Ошибка 404
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
        Оборудование не найдено
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Устройства с таким идентификатором нет в каталоге IT-лаборатории или
        страница была удалена.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
      >
        ← Назад к каталогу
      </Link>
    </div>
  );
}

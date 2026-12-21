import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
          Практическая часть экзамена · Вариант 2
        </span>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
          О проекте «Инвентарь IT-лаборатории»
        </h1>

        <p className="mt-3 leading-relaxed text-slate-600">
          Веб-приложение для просмотра и учёта учебного оборудования
          IT-лаборатории. Реализовано на стеке{" "}
          <strong className="font-semibold text-slate-800">
            Next.js (App Router) + TypeScript + Tailwind CSS
          </strong>{" "}
          без использования внешнего бэкенда и базы данных.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">
          Реализованная функциональность
        </h2>
        <ul className="mt-2 list-inside list-disc space-y-1.5 text-sm text-slate-600">
          <li>
            Адаптивная сетка карточек оборудования (1 / 2 / 3 колонки) с
            типизированным компонентом{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              EquipmentCard
            </code>
            .
          </li>
          <li>
            Живой поиск по названию, фильтр по категориям и сортировка по
            количеству единиц (по возрастанию / по убыванию).
          </li>
          <li>
            Динамические страницы{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              /equipment/[id]
            </code>{" "}
            с полным описанием, характеристиками и обработкой несуществующего ID
            (404).
          </li>
          <li>
            Закладки (звёздочки) с сохранением в{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              localStorage
            </code>{" "}
            и переключатель «Только отмеченные (N)».
          </li>
        </ul>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              ФИО
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Соловьев Риад Хикметович
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Группа
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">02-24</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Поток
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">14:00</p>
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            ← Перейти к каталогу
          </Link>
        </div>
      </div>
    </div>
  );
}

import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LAB_EQUIPMENT, type EquipmentStatus } from "@/data/equipment";

const STATUS_STYLES: Record<EquipmentStatus, string> = {
  "В наличии": "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Выдано: "bg-amber-50 text-amber-700 ring-amber-600/20",
};

interface EquipmentDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return LAB_EQUIPMENT.map((item) => ({ id: String(item.id) }));
}

async function EquipmentDetails({
  params,
}: EquipmentDetailPageProps) {
  const { id } = await params;
  const numericId = Number(id);
  const item = LAB_EQUIPMENT.find((entry) => entry.id === numericId);

  if (!item || !Number.isInteger(numericId)) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-800"
      >
        ← Назад к каталогу
      </Link>

      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
            {item.category}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[item.status]}`}
          >
            {item.status}
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            ID: {item.id}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
          {item.name}
        </h1>

        <p className="mt-2 text-base font-medium text-slate-600">
          {item.shortDesc}
        </p>

        <p className="mt-4 leading-relaxed text-slate-700">{item.fullDesc}</p>

        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Количество в лаборатории
          </p>
          <p className="mt-1 text-xl font-bold text-slate-900">
            {item.quantity} шт.
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-base font-semibold text-slate-900">
            Технические характеристики
          </h2>
          <ul className="mt-3 space-y-2">
            {item.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-800"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

export default function EquipmentDetailPage({
  params,
}: EquipmentDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Загрузка информации об оборудовании...
        </div>
      }
    >
      <EquipmentDetails params={params} />
    </Suspense>
  );
}

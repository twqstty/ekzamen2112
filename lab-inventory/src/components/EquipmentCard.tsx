import Link from "next/link";
import type { EquipmentCategory, EquipmentStatus } from "@/data/equipment";

export interface EquipmentCardProps {
  id: number;
  name: string;
  category: EquipmentCategory;
  quantity: number;
  status: EquipmentStatus;
  shortDesc: string;
  isBookmarked: boolean;
  onToggleBookmark: (id: number) => void;
}

const STATUS_STYLES: Record<EquipmentStatus, string> = {
  "В наличии": "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Выдано: "bg-amber-50 text-amber-700 ring-amber-600/20",
};

export function EquipmentCard({
  id,
  name,
  category,
  quantity,
  status,
  shortDesc,
  isBookmarked,
  onToggleBookmark,
}: EquipmentCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-indigo-300 hover:shadow-md">
      <div>
        <div className="mb-2.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
              {category}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[status]}`}
            >
              {status}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(id)}
            aria-label={
              isBookmarked ? "Убрать из отмеченных" : "Добавить в отмеченные"
            }
            aria-pressed={isBookmarked}
            title={
              isBookmarked ? "Убрать из отмеченных" : "Добавить в отмеченные"
            }
            className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border text-lg leading-none transition-colors ${
              isBookmarked
                ? "border-amber-300 bg-amber-50 text-amber-500 hover:bg-amber-100"
                : "border-slate-200 bg-slate-50 text-slate-400 hover:border-amber-300 hover:text-amber-500"
            }`}
          >
            {isBookmarked ? "★" : "☆"}
          </button>
        </div>

        <Link href={`/equipment/${id}`} className="block">
          <h2 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-indigo-600">
            {name}
          </h2>
          <p className="mt-1.5 text-sm leading-snug text-slate-600">
            {shortDesc}
          </p>
        </Link>
      </div>

      <Link
        href={`/equipment/${id}`}
        className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-sm"
      >
        <span className="text-slate-500">
          Количество:{" "}
          <strong className="font-semibold text-slate-900">{quantity} шт.</strong>
        </span>
        <span className="font-medium text-indigo-600 transition-transform group-hover:translate-x-0.5">
          Подробнее →
        </span>
      </Link>
    </article>
  );
}

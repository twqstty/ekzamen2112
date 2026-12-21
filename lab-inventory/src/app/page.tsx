import { EquipmentCatalog } from "@/components/EquipmentCatalog";
import { LAB_EQUIPMENT } from "@/data/equipment";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Каталог оборудования
        </h1>
        <p className="text-sm text-slate-500">
          Учёт учебной техники IT-лаборатории
        </p>
      </div>

      <EquipmentCatalog items={LAB_EQUIPMENT} />
    </div>
  );
}

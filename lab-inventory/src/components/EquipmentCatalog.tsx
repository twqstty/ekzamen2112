'use client';

import { useMemo, useState, useSyncExternalStore } from "react";
import type { EquipmentCategory, LabItem } from "@/data/equipment";
import { EquipmentCard } from "./EquipmentCard";

type CategoryFilter = "Все" | EquipmentCategory;
type SortOrder = "default" | "asc" | "desc";

const CATEGORIES: CategoryFilter[] = [
  "Все",
  "Ноутбуки",
  "Периферия",
  "Сетевое",
];

const STORAGE_KEY = "lab-inventory-bookmarks";
const EMPTY_BOOKMARKS: number[] = [];

let cachedRaw: string | null = null;
let cachedParsed: number[] = EMPTY_BOOKMARKS;
const listeners = new Set<() => void>();

function subscribeBookmarks(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getBookmarksSnapshot(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_BOOKMARKS;
      return cachedParsed;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter((value): value is number => typeof value === "number")
      : EMPTY_BOOKMARKS;
    return cachedParsed;
  } catch {
    return EMPTY_BOOKMARKS;
  }
}

function saveBookmarks(next: number[]) {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedParsed = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota or privacy mode errors
  }
  listeners.forEach((listener) => listener());
}

interface EquipmentCatalogProps {
  items: LabItem[];
}

export function EquipmentCatalog({ items }: EquipmentCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("Все");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const bookmarkedIds = useSyncExternalStore(
    subscribeBookmarks,
    getBookmarksSnapshot,
    () => EMPTY_BOOKMARKS
  );

  const toggleBookmark = (id: number) => {
    const current = getBookmarksSnapshot();
    const next = current.includes(id)
      ? current.filter((itemId) => itemId !== id)
      : [...current, id];
    saveBookmarks(next);
  };

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const result = items.filter((item) => {
      const matchesSearch =
        normalizedQuery === "" ||
        item.name.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === "Все" || item.category === selectedCategory;
      const matchesBookmark =
        !onlyBookmarked || bookmarkedIds.includes(item.id);

      return matchesSearch && matchesCategory && matchesBookmark;
    });

    if (sortOrder === "asc") {
      return [...result].sort((a, b) => a.quantity - b.quantity);
    }
    if (sortOrder === "desc") {
      return [...result].sort((a, b) => b.quantity - a.quantity);
    }
    return result;
  }, [items, searchQuery, selectedCategory, sortOrder, onlyBookmarked, bookmarkedIds]);

  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <label htmlFor="equipment-search" className="sr-only">
              Поиск по названию устройства
            </label>
            <input
              id="equipment-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по названию устройства..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="equipment-sort" className="sr-only">
              Сортировка по количеству
            </label>
            <select
              id="equipment-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            >
              <option value="default">Сортировка: по умолчанию</option>
              <option value="asc">Количество: по возрастанию</option>
              <option value="desc">Количество: по убыванию</option>
            </select>
          </div>

          <div className="md:col-span-4 md:flex md:justify-end">
            <button
              type="button"
              onClick={() => setOnlyBookmarked((prev) => !prev)}
              aria-pressed={onlyBookmarked}
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors md:w-auto ${
                onlyBookmarked
                  ? "border-amber-400 bg-amber-50 text-amber-800 hover:bg-amber-100"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span className={onlyBookmarked ? "text-amber-500" : "text-slate-400"}>
                {onlyBookmarked ? "★" : "☆"}
              </span>
              <span>Только отмеченные ({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Фильтр по категориям">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-slate-500">
            Найдено позиций:{" "}
            <strong className="font-semibold text-slate-700">
              {filteredItems.length}
            </strong>{" "}
            из {items.length}
          </span>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-slate-800">
            Оборудование не найдено
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Попробуйте изменить поисковый запрос, категорию или отключить фильтр
            отмеченных.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("Все");
              setSortOrder("default");
              setOnlyBookmarked(false);
            }}
            className="mt-4 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <EquipmentCard
              key={item.id}
              id={item.id}
              name={item.name}
              category={item.category}
              quantity={item.quantity}
              status={item.status}
              shortDesc={item.shortDesc}
              isBookmarked={bookmarkedIds.includes(item.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
    </section>
  );
}

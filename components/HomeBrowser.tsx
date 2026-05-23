"use client";

import { useMemo, useState } from "react";
import type { Recipe } from "../types/recipe";
import { RecipeCard } from "./RecipeCard";

type Props = {
  recipes: Recipe[];
  categories: string[];
  cuisines: string[];
  proteins: string[];
  tags: string[];
};

type Filters = {
  query: string;
  category: string | null;
  cuisine: string | null;
  protein: string | null;
  tag: string | null;
  kidFriendlyOnly: boolean;
};

const EMPTY: Filters = {
  query: "",
  category: null,
  cuisine: null,
  protein: null,
  tag: null,
  kidFriendlyOnly: false,
};

export function HomeBrowser({
  recipes,
  categories,
  cuisines,
  proteins,
  tags,
}: Props) {
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [showAllFilters, setShowAllFilters] = useState(false);

  const filtered = useMemo(
    () => filterRecipes(recipes, filters),
    [recipes, filters],
  );

  const update = (patch: Partial<Filters>) =>
    setFilters((prev) => ({ ...prev, ...patch }));

  const hasActive =
    filters.query ||
    filters.category ||
    filters.cuisine ||
    filters.protein ||
    filters.tag ||
    filters.kidFriendlyOnly;

  return (
    <div className="flex flex-col gap-4">
      {/* Sticky search + quick filters */}
      <div className="sticky top-0 z-10 -mx-4 border-b border-stone-200 bg-stone-50/95 px-4 pb-3 pt-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:bg-white sm:px-4 sm:py-4">
        <div className="flex items-center gap-2">
          <input
            type="search"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            placeholder="Search recipes…"
            className="h-12 flex-1 rounded-xl border border-stone-300 bg-white px-4 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-500 focus:outline-none"
          />
          {hasActive ? (
            <button
              type="button"
              onClick={() => {
                setFilters(EMPTY);
                setShowAllFilters(false);
              }}
              className="h-12 shrink-0 rounded-xl border border-stone-300 bg-white px-3 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Clear
            </button>
          ) : null}
        </div>

        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          <Chip
            active={filters.kidFriendlyOnly}
            onClick={() => update({ kidFriendlyOnly: !filters.kidFriendlyOnly })}
          >
            Kid friendly
          </Chip>
          {categories.map((c) => (
            <Chip
              key={c}
              active={filters.category === c}
              onClick={() =>
                update({ category: filters.category === c ? null : c })
              }
            >
              {c}
            </Chip>
          ))}
          <button
            type="button"
            onClick={() => setShowAllFilters((s) => !s)}
            className="h-9 shrink-0 rounded-full border border-stone-300 bg-white px-3 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            {showAllFilters ? "Hide filters" : "More filters"}
          </button>
        </div>

        {showAllFilters ? (
          <div className="mt-3 flex flex-col gap-3 rounded-xl border border-stone-200 bg-stone-50 p-3">
            <FilterRow
              label="Cuisine"
              values={cuisines}
              selected={filters.cuisine}
              onSelect={(v) => update({ cuisine: v })}
            />
            <FilterRow
              label="Protein"
              values={proteins}
              selected={filters.protein}
              onSelect={(v) => update({ protein: v })}
            />
            <FilterRow
              label="Tag"
              values={tags}
              selected={filters.tag}
              onSelect={(v) => update({ tag: v })}
            />
          </div>
        ) : null}
      </div>

      <div className="text-xs text-stone-500">
        {filtered.length} {filtered.length === 1 ? "recipe" : "recipes"}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No recipes match those filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "h-9 shrink-0 rounded-full border px-3 text-xs font-medium transition " +
        (active
          ? "border-stone-900 bg-stone-900 text-white"
          : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50")
      }
    >
      {children}
    </button>
  );
}

function FilterRow({
  label,
  values,
  selected,
  onSelect,
}: {
  label: string;
  values: string[];
  selected: string | null;
  onSelect: (v: string | null) => void;
}) {
  if (values.length === 0) return null;
  return (
    <div>
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {values.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => onSelect(selected === v ? null : v)}
            className={
              "rounded-full border px-2.5 py-1 text-xs transition " +
              (selected === v
                ? "border-stone-900 bg-stone-900 text-white"
                : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50")
            }
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}

function filterRecipes(recipes: Recipe[], f: Filters): Recipe[] {
  const q = f.query.trim().toLowerCase();
  return recipes.filter((r) => {
    if (f.category && r.category !== f.category) return false;
    if (f.cuisine && r.cuisine !== f.cuisine) return false;
    if (f.protein && !r.protein.some((p) => p === f.protein)) return false;
    if (f.tag && !r.tags.includes(f.tag)) return false;
    if (f.kidFriendlyOnly && !r.kidFriendly) return false;
    if (q) {
      const haystack = [
        r.name,
        r.category,
        r.cuisine,
        r.mealType,
        ...r.protein,
        ...r.tags,
        ...r.databaseIngredientList,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

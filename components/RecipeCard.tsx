import Link from "next/link";
import type { Recipe } from "../types/recipe";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      className="group flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:shadow-md hover:border-stone-300 active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-semibold leading-tight text-stone-900 group-hover:text-stone-700">
          {recipe.name}
        </h2>
        {recipe.kidFriendly ? (
          <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
            Kid friendly
          </span>
        ) : null}
      </div>

      <div className="text-sm text-stone-600">
        {recipe.category} • {recipe.cuisine}
      </div>

      <div className="text-sm text-stone-500">{recipe.cookTime}</div>

      {recipe.tags.length > 0 ? (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {recipe.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </Link>
  );
}

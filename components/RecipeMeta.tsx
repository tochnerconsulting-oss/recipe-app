import type { Recipe } from "../types/recipe";

export function RecipeMeta({ recipe }: { recipe: Recipe }) {
  return (
    <div className="flex flex-col gap-3 text-sm text-stone-600">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-medium text-stone-800">{recipe.category}</span>
        <span className="text-stone-400">•</span>
        <span>{recipe.cuisine}</span>
        <span className="text-stone-400">•</span>
        <span>{recipe.cookTime}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {recipe.kidFriendly ? (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            Kid friendly
          </span>
        ) : null}
        {recipe.protein.length > 0 ? (
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-700">
            Protein: {recipe.protein.join(", ")}
          </span>
        ) : null}
        {recipe.mealType && recipe.mealType !== "—" ? (
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-700">
            {recipe.mealType}
          </span>
        ) : null}
      </div>

      {recipe.tags.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      {recipe.source ? (
        <div className="text-xs text-stone-500">Source: {recipe.source}</div>
      ) : null}
    </div>
  );
}

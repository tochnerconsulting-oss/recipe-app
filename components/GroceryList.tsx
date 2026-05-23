import type { Ingredient } from "../types/recipe";

export function GroceryList({ ingredients }: { ingredients: Ingredient[] }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
        Product needs
      </h3>
      <ul className="flex flex-col gap-1.5">
        {ingredients.map((ing, i) => (
          <li key={`${ing.name}-${i}`} className="flex gap-2 text-stone-800">
            <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-stone-400" />
            <span>
              <span className="font-medium capitalize">{ing.name}</span>:{" "}
              {ing.scalable && ing.quantity !== null ? (
                <span>{formatLine(ing)}</span>
              ) : (
                <span className="text-stone-600">as needed</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatLine(ing: Ingredient): string {
  const parts: string[] = [];
  if (ing.quantity !== null) {
    // Use displayText's "qty unit" prefix, which is already nicely formatted.
    parts.push(
      ing.displayText.split(" " + (ing.name || ""))[0] || ing.displayText,
    );
  }
  return parts.join(" ");
}

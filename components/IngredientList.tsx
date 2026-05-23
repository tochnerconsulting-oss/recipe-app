import type { Ingredient } from "../types/recipe";

export function IngredientList({
  ingredients,
  title,
}: {
  ingredients: Ingredient[];
  title?: string;
}) {
  const groups = groupIngredients(ingredients);
  return (
    <div className="flex flex-col gap-3">
      {title ? (
        <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          {title}
        </h3>
      ) : null}
      {groups.map((group, idx) => (
        <div key={group.label || `g-${idx}`} className="flex flex-col gap-1.5">
          {group.label ? (
            <div className="text-sm font-medium text-stone-700">
              {group.label}
            </div>
          ) : null}
          <ul className="flex flex-col gap-1.5">
            {group.items.map((ing, i) => (
              <li
                key={`${ing.name}-${i}`}
                className="flex gap-2 text-stone-800"
              >
                <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-stone-400" />
                <span>{ing.displayText}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function groupIngredients(
  ingredients: Ingredient[],
): { label?: string; items: Ingredient[] }[] {
  const groups: { label?: string; items: Ingredient[] }[] = [];
  for (const ing of ingredients) {
    const label = ing.groupLabel;
    let group = groups.find((g) => g.label === label);
    if (!group) {
      group = { label, items: [] };
      groups.push(group);
    }
    group.items.push(ing);
  }
  return groups;
}

import { Ingredient } from "../types/recipe";
import { formatQuantity } from "./fractions";

export function scaleIngredients(
  ingredients: Ingredient[],
  baseCount: number,
  desiredCount: number,
): Ingredient[] {
  if (!baseCount || baseCount <= 0) baseCount = 1;
  if (!desiredCount || desiredCount <= 0) desiredCount = baseCount;
  const multiplier = desiredCount / baseCount;

  return ingredients.map((ingredient) => {
    if (!ingredient.scalable || ingredient.quantity === null) {
      return ingredient;
    }
    const newQty = ingredient.quantity * multiplier;
    return {
      ...ingredient,
      quantity: newQty,
      displayText: buildDisplay(newQty, ingredient.unit, ingredient.name, ingredient.notes),
    };
  });
}

function buildDisplay(
  qty: number,
  unit: string | null,
  name: string,
  notes: string | undefined,
): string {
  const parts: string[] = [formatQuantity(qty)];
  if (unit) parts.push(unit);
  if (name) parts.push(name);
  let line = parts.filter(Boolean).join(" ").trim();
  if (notes) line = `${line} (${notes})`;
  return line;
}

export function computeMultiplier(baseCount: number, desiredCount: number): number {
  if (!baseCount || baseCount <= 0) return 1;
  if (!desiredCount || desiredCount <= 0) return 1;
  return desiredCount / baseCount;
}

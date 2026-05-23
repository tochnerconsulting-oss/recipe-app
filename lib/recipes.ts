import recipesData from "../data/recipes.json";
import type { Recipe } from "../types/recipe";

export const recipes: Recipe[] = recipesData as Recipe[];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug);
}

export function getAllSlugs(): string[] {
  return recipes.map((r) => r.slug);
}

export function uniqueValues<T extends keyof Recipe>(
  field: T,
): string[] {
  const set = new Set<string>();
  for (const recipe of recipes) {
    const val = recipe[field];
    if (Array.isArray(val)) {
      for (const v of val) if (v) set.add(String(v));
    } else if (typeof val === "string" && val && val !== "—") {
      set.add(val);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

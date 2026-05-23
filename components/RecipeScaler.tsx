"use client";

import { useMemo, useState } from "react";
import type { Recipe } from "../types/recipe";
import { computeMultiplier, scaleIngredients } from "../lib/scaleIngredients";
import { IngredientList } from "./IngredientList";
import { GroceryList } from "./GroceryList";

export function RecipeScaler({ recipe }: { recipe: Recipe }) {
  const [desired, setDesired] = useState<number>(recipe.baseCount);
  const [text, setText] = useState<string>(String(recipe.baseCount));

  const multiplier = computeMultiplier(recipe.baseCount, desired);
  const scaled = useMemo(
    () => scaleIngredients(recipe.ingredients, recipe.baseCount, desired),
    [recipe.ingredients, recipe.baseCount, desired],
  );

  const reset = () => {
    setDesired(recipe.baseCount);
    setText(String(recipe.baseCount));
  };

  const onChange = (raw: string) => {
    setText(raw);
    const n = parseInt(raw, 10);
    if (!Number.isNaN(n) && n > 0) setDesired(n);
  };

  const bump = (delta: number) => {
    const next = Math.max(1, desired + delta);
    setDesired(next);
    setText(String(next));
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-stone-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
            Scale recipe
          </h3>
          {desired !== recipe.baseCount ? (
            <button
              type="button"
              onClick={reset}
              className="text-xs font-medium text-stone-500 underline-offset-2 hover:underline"
            >
              Reset
            </button>
          ) : null}
        </div>

        <div className="mt-3 text-sm text-stone-700">
          Base: {recipe.baseCount} {recipe.yieldLabel}
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => bump(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-stone-300 bg-white text-xl font-medium text-stone-700 hover:bg-stone-50 active:scale-95"
            aria-label="Decrease"
          >
            −
          </button>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={text}
            onChange={(e) => onChange(e.target.value)}
            className="h-12 w-24 rounded-xl border border-stone-300 bg-white text-center text-lg font-semibold tabular-nums focus:border-stone-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => bump(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-stone-300 bg-white text-xl font-medium text-stone-700 hover:bg-stone-50 active:scale-95"
            aria-label="Increase"
          >
            +
          </button>
          <div className="ml-2 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium tabular-nums text-stone-700">
            {formatMultiplier(multiplier)}× multiplier
          </div>
        </div>

        <div className="mt-2 text-xs text-stone-500">
          Want to make {desired} {recipe.yieldLabel}.
        </div>
      </div>

      <IngredientList ingredients={scaled} title="Updated ingredients" />

      <GroceryList ingredients={scaled} />
    </div>
  );
}

function formatMultiplier(m: number): string {
  if (Math.abs(m - Math.round(m)) < 0.01) return String(Math.round(m));
  return m.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

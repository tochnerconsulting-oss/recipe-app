import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getRecipeBySlug } from "../../../lib/recipes";
import { IngredientList } from "../../../components/IngredientList";
import { RecipeMeta } from "../../../components/RecipeMeta";
import { RecipeScaler } from "../../../components/RecipeScaler";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-700"
      >
        ← Back to recipes
      </Link>

      <header className="mb-6 flex flex-col gap-3">
        <h1 className="text-2xl font-semibold leading-tight text-stone-900 sm:text-3xl">
          {recipe.name}
        </h1>
        <RecipeMeta recipe={recipe} />
      </header>

      <RecipeScaler recipe={recipe} />

      <section className="mt-8 flex flex-col gap-5 border-t border-stone-200 pt-8">
        <IngredientList
          ingredients={recipe.ingredients}
          title="Original ingredients"
        />

        {recipe.optionalAddIns.length > 0 ? (
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">
              Optional add-ins / substitutions
            </h3>
            <ul className="flex flex-col gap-1.5">
              {recipe.optionalAddIns.map((line, i) => (
                <li key={i} className="flex gap-2 text-stone-800">
                  <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-stone-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="mt-8 flex flex-col gap-5 border-t border-stone-200 pt-8">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Instructions
        </h3>
        <ol className="flex flex-col gap-5">
          {recipe.instructions.map((section, i) => (
            <li key={i} className="flex flex-col gap-2">
              <div className="flex items-baseline gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <h4 className="text-base font-semibold text-stone-900">
                  {section.title}
                </h4>
              </div>
              <ul className="flex flex-col gap-1.5 pl-10">
                {section.steps.map((step, j) => (
                  <li key={j} className="flex gap-2 text-stone-800">
                    <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-stone-400" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {recipe.tasteTextureNotes || recipe.whenWeLikeToMakeThis ? (
        <section className="mt-8 grid grid-cols-1 gap-4 border-t border-stone-200 pt-8 sm:grid-cols-2">
          {recipe.tasteTextureNotes ? (
            <div className="rounded-2xl bg-warm-100 p-4">
              <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">
                Taste / texture
              </h3>
              <p className="text-stone-800">{recipe.tasteTextureNotes}</p>
            </div>
          ) : null}
          {recipe.whenWeLikeToMakeThis ? (
            <div className="rounded-2xl bg-warm-100 p-4">
              <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">
                When we like to make this
              </h3>
              <p className="text-stone-800">{recipe.whenWeLikeToMakeThis}</p>
            </div>
          ) : null}
        </section>
      ) : null}

      {recipe.databaseIngredientList.length > 0 ? (
        <section className="mt-8 border-t border-stone-200 pt-8">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">
            Ingredient list (for database use)
          </h3>
          <p className="text-sm text-stone-600">
            {recipe.databaseIngredientList.join(", ")}
          </p>
        </section>
      ) : null}
    </main>
  );
}

import { recipes, uniqueValues } from "../lib/recipes";
import { HomeBrowser } from "../components/HomeBrowser";

export default function HomePage() {
  const categories = uniqueValues("category");
  const cuisines = uniqueValues("cuisine");
  const proteins = uniqueValues("protein");
  const tags = uniqueValues("tags");

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <header className="mb-5 sm:mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          My Recipe Dashboard
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          {recipes.length} recipes — search, filter, scale, shop.
        </p>
      </header>

      <HomeBrowser
        recipes={recipes}
        categories={categories}
        cuisines={cuisines}
        proteins={proteins}
        tags={tags}
      />
    </main>
  );
}

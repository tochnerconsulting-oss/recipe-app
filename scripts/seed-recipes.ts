/**
 * One-shot generator: parses the initial set of recipes (snapshot of the
 * Google Drive folder at build time) into data/recipes.json.
 *
 * Future refreshes go through scripts/import-recipes.ts which pulls live
 * from the Drive API. This file is kept so the dataset is reproducible
 * without Drive access — useful for tests and CI.
 *
 * Run: npx tsx scripts/seed-recipes.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseRecipe } from "../lib/parseRecipe";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

type Seed = {
  category: string;
  title: string;
  driveDocId?: string;
  rawText: string;
};

const SEEDS: Seed[] = [
  // ─────────────────────────────────── Breakfast ──────────────────────────
  {
    category: "Breakfast",
    title: "Bacon Egg Bites",
    driveDocId: "1Wr5gmPDM7V6WLV2XzS_fRMEPA7xpdAt5bZhVADxJn4E",
    rawText: `RECIPE NAME
Bacon Egg Bites (12 Count)

CATEGORY
Breakfast

CUISINE
American

MEAL TYPE
Quick Breakfast / Meal Prep

COOK TIME
25–30 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs, Bacon

TAGS
breakfast, high-protein, meal-prep, kid-friendly, low-carb

---

INGREDIENTS
• 10 large eggs
• 8 slices bacon, cooked and finely chopped
• ½ cup milk (or half-and-half for richer bites)
• ½ tsp kosher salt
• ¼ tsp black pepper
• Cooking spray or light oil

OPTIONAL ADD-INS / SUBSTITUTIONS
• Use half-and-half instead of milk for a richer texture
• Turkey bacon can be substituted for regular bacon
• Can add shredded cheese if desired

---

INSTRUCTIONS

1. Prep the Oven & Mold
• Preheat oven to 325°F
• Lightly spray the silicone mold with cooking spray to help release the egg bites

2. Cook the Bacon
• Cook bacon until crispy
• Let cool slightly
• Chop into small pieces so bacon distributes evenly in each bite

3. Mix the Eggs
• In a bowl whisk together: eggs, milk, kosher salt, black pepper
• Whisk until the mixture is fully smooth with no streaks

4. Fill the Mold
• Evenly divide chopped bacon among the 12 cups (about 1½–2 teaspoons per cup)
• Pour egg mixture into each cup until about ¾ full
• Lightly tap the mold on the counter to release air bubbles

5. Bake
• Place the silicone mold on a rimmed baking sheet for stability
• Bake at 325°F for 25–30 minutes
• Egg bites are done when the centers are just set and no longer jiggly

---

TASTE / TEXTURE NOTES
Soft and fluffy egg bites with crispy bacon pieces throughout. Simple, savory, and similar to a classic coffee shop egg bite but without cheese.

WHEN WE LIKE TO MAKE THIS
Great for quick weekday breakfasts, protein-heavy snacks, or making a batch ahead for the week.

---

INGREDIENT LIST FOR DATABASE USE
eggs, bacon, milk, kosher salt, black pepper, cooking spray`,
  },
  {
    category: "Breakfast",
    title: "Egg Bite Base",
    driveDocId: "1OFKhWanczcVPq0yTt6M3eg8Nq3p_-mw95m-eMjEUhmU",
    rawText: `RECIPE NAME
Egg Bite Base Recipe (12 Count)

CATEGORY
Breakfast

CUISINE
American

MEAL TYPE
Meal Prep / Quick Breakfast

COOK TIME
25–30 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs, Cottage Cheese

TAGS
breakfast, high-protein, meal-prep, kid-friendly, eggs

---

INGREDIENTS
• 8 large eggs
• ½ cup cottage cheese (for creaminess; can substitute Greek yogurt or ricotta)
• ¼ cup heavy cream or milk (optional, for lighter texture)
• ½ tsp salt
• ¼ tsp black pepper
• Pinch garlic powder or onion powder (optional)

OPTIONAL ADD-INS / SUBSTITUTIONS
• ½ cup shredded cheese (cheddar, Monterey jack, Swiss, or Gruyère)
• Cooked bacon pieces
• Sautéed spinach
• Mushrooms
• Bell peppers
• Diced ham or sausage

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 325°F (150°C).

2. Blend the Egg Base
• Add eggs, cottage cheese, cream or milk, salt, and pepper to a blender.
• Blend for about 20–30 seconds until the mixture is smooth and slightly frothy.

3. Prepare Mix-Ins
• Lightly sauté any vegetables or meats so excess moisture cooks off.
• Divide the mix-ins evenly among a greased or silicone muffin pan.

4. Fill the Cups
• Pour the egg mixture over the mix-ins, filling each cup about ¾ full.

5. Prepare Water Bath (Optional but helpful)
• Place the muffin pan inside a larger baking dish.

6. Bake
• Bake for 25–30 minutes until the centers are just set.

7. Cool and Store
• Let cool slightly before removing from the pan.
• Store in the refrigerator for up to 5 days or freeze for up to 2 months.

---

TASTE / TEXTURE NOTES
Soft, fluffy egg bites with a creamy interior thanks to the cottage cheese base. The texture is similar to coffee shop egg bites.

WHEN WE LIKE TO MAKE THIS
Great for weekly breakfast meal prep or quick protein breakfasts during busy mornings.

---

INGREDIENT LIST FOR DATABASE USE
eggs, cottage cheese, heavy cream or milk, salt, black pepper, garlic powder, onion powder, shredded cheese`,
  },
  {
    category: "Breakfast",
    title: "German Pancake (Dutch Baby Style)",
    driveDocId: "1p1-3-ZzrgYemzayUDNHexSeGamyUDzmhDHN1-xK7gy0",
    rawText: `RECIPE NAME
German Pancake (Dutch Baby Style)

CATEGORY
Breakfast

CUISINE
German / American

MEAL TYPE
Breakfast / Brunch

COOK TIME
20 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs, Milk

TAGS
pancake, breakfast, baked, kid-friendly, easy

SOURCE
berg_bakes (Instagram)

---

INGREDIENTS
• 6 large eggs
• 1 cup all-purpose flour
• 1 cup milk
• ½ tsp salt
• 1 tsp vanilla extract
• 4 tbsp butter

OPTIONAL ADD-INS / SUBSTITUTIONS
• Powdered sugar for topping
• Fresh fruit (berries, apples, bananas)
• Maple syrup
• Lemon juice + sugar for a classic version

---

INSTRUCTIONS

1. Preheat Oven & Dish
• Place a 9x13 baking dish in the oven with butter inside.
• Turn oven to 375°F and allow butter to fully melt.

2. Mix Batter
• In a bowl whisk together eggs, flour, milk, salt, and vanilla until smooth.

3. Prepare Dish
• Once butter is melted, carefully remove dish and swirl butter to coat sides.

4. Bake
• Pour batter into hot dish.
• Return to oven and bake for 20 minutes.

5. Serve
• Pancake will puff up and turn golden.
• Serve immediately with syrup, powdered sugar, or fruit.

---

TASTE / TEXTURE NOTES
Light and airy with crispy edges and a soft, custardy center.

WHEN WE LIKE TO MAKE THIS
Great for weekend breakfast or when feeding a group quickly.

---

INGREDIENT LIST FOR DATABASE USE
eggs, flour, milk, salt, vanilla extract, butter`,
  },
  {
    category: "Breakfast",
    title: "Easy Basic Crêpes",
    driveDocId: "1lmv3BgLArTLRo5VkJC-JNex6B689jzJlQV8zfdIovQU",
    rawText: `RECIPE NAME
Easy Basic Crêpes

CATEGORY
Breakfast

CUISINE
French

MEAL TYPE
Breakfast / Brunch

COOK TIME
15 minutes (plus batter rest time)

KID FRIENDLY
Yes

PROTEIN
Eggs, Milk

TAGS
crepes, breakfast, french, brunch, kid-friendly

SOURCE
Delish – Easy Basic Crêpes Recipe

---

INGREDIENTS
• 2 large eggs, room temperature
• 1¼ cups whole milk, room temperature
• 1 cup all-purpose flour
• 4 tsp granulated sugar
• ½ tsp kosher salt
• 3 tbsp unsalted butter, melted and cooled
• ½ tsp butter (for cooking pan)
• Fresh berries (for serving, optional)
• Powdered sugar (for serving, optional)

OPTIONAL ADD-INS / SUBSTITUTIONS
• Nutella or chocolate spread
• Sliced bananas or strawberries
• Whipped cream
• Ham and cheese for savory crepes

---

INSTRUCTIONS

1. Make the Batter
• In a blender combine eggs, milk, flour, sugar, salt, and melted butter.
• Blend until smooth (about 1 minute).

2. Rest the Batter
• Cover and refrigerate for at least 1 hour (or up to 2 days).

3. Heat the Pan
• Preheat a nonstick skillet over medium heat.
• Add a small amount of butter.

4. Cook the Crepes
• Pour about ¼ cup batter into the pan.
• Tilt the pan in a circular motion so batter spreads thinly.

5. Flip
• Cook about 45 seconds until golden, then flip and cook another 30–45 seconds.

6. Serve
• Fold into quarters and serve with berries, powdered sugar, or fillings of choice.

---

TASTE / TEXTURE NOTES
Thin, delicate pancakes with a lightly sweet flavor and soft, flexible texture.

WHEN WE LIKE TO MAKE THIS
Great weekend breakfast or brunch that kids can customize with toppings.

---

INGREDIENT LIST FOR DATABASE USE
eggs, milk, flour, sugar, salt, butter, berries`,
  },
  {
    category: "Breakfast",
    title: "Cheesy Italian Bacon Pie",
    driveDocId: "1spYUIv5qILU2wO0A77sk8-PL_WcgL1PuJR1_DvUdvjc",
    rawText: `RECIPE NAME
Cheesy Italian Bacon Pie

CATEGORY
Breakfast / Brunch

CUISINE
Italian

MEAL TYPE
Brunch / Weekend Meal

COOK TIME
35–40 minutes (plus prep)

KID FRIENDLY
Moderate

PROTEIN
Eggs, Pancetta, Cheese

TAGS
brunch, quiche, italian, eggs, bacon

---

INGREDIENTS
• 1 frozen uncooked pie crust (9-inch), thawed
• 1 tbsp extra-virgin olive oil
• 4 oz pancetta, chopped into small pieces
• 2 zucchini, chopped
• 2 shallots, chopped
• 1 clove garlic, finely chopped
• 4 large eggs
• 1 cup heavy whipping cream
• 1 cup fontina cheese, grated
• 2 tbsp fresh basil, chopped
• 1 tsp Dijon mustard
• ¾ tsp kosher salt
• ½ tsp black pepper
• ¼ tsp ground nutmeg
• All-purpose flour for dusting

OPTIONAL ADD-INS / SUBSTITUTIONS
• Bacon can replace pancetta
• Gruyère or mozzarella can substitute for fontina
• Spinach can replace zucchini

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 450°F.
• Place rack in the center of the oven.

2. Prepare the Pie Crust
• Unroll crust on a lightly floured surface and repair any tears.
• Place into a 9-inch pie dish and crimp the edges.
• Pierce the crust with a fork.
• Chill the crust for at least 10 minutes.

3. Blind Bake the Crust
• Bake the crust until lightly golden, about 10 minutes.
• Set aside to cool.
• Reduce oven temperature to 375°F.

4. Cook the Pancetta
• Heat olive oil in a skillet over medium-high heat.
• Cook pancetta until crisp.
• Remove with a slotted spoon and drain on paper towels.

5. Cook the Vegetables
• Add zucchini, shallots, and garlic to the same skillet.
• Sauté until zucchini is just tender, about 5–6 minutes.
• Let cool slightly.

6. Make the Filling
• In a bowl whisk together eggs and cream.
• Stir in cheese, basil, pancetta, Dijon mustard, salt, pepper, nutmeg, and zucchini mixture.

7. Bake the Pie
• Pour filling into the cooled crust.
• Bake 35–40 minutes until the center is set and edges are lightly browned.

8. Cool and Serve
• Let cool 20–30 minutes before slicing.

---

TASTE / TEXTURE NOTES
Rich, savory quiche-style pie with creamy eggs, salty pancetta, and mild sweetness from zucchini.

WHEN WE LIKE TO MAKE THIS
Perfect for brunch, weekend breakfasts, or holiday gatherings.

---

INGREDIENT LIST FOR DATABASE USE
pie crust, olive oil, pancetta, zucchini, shallots, garlic, eggs, heavy cream, fontina cheese, basil, dijon mustard, kosher salt, black pepper, nutmeg`,
  },
  {
    category: "Breakfast",
    title: "Banana Chocolate Chip Bread (Loaf)",
    driveDocId: "1UorDH8dCLqIxQ8CUEUdUnrQmLEtA5l9JwGQ8GoRS_GM",
    rawText: `RECIPE NAME
Banana Chocolate Chip Bread (Loaf)

CATEGORY
Breakfast / Dessert

CUISINE
American

MEAL TYPE
Breakfast / Snack / Baking

COOK TIME
50–55 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs

TAGS
banana bread, baking, chocolate chips, kid-friendly, classic

SOURCE
The Missions Cookbook (adapted)

---

INGREDIENTS
• 2 cups granulated sugar
• 1 cup butter, softened
• 6 ripe medium bananas, mashed
• 4 eggs, well beaten
• 2½ cups cake flour, sifted
• 1 tsp salt
• 2 tsp baking soda
• 1 cup chocolate chips

OPTIONAL ADD-INS / SUBSTITUTIONS
• Walnuts or pecans
• Dark chocolate chips
• Cinnamon (½ tsp)

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 350°F.

2. Cream
• Cream butter and sugar until fluffy.

3. Add Wet Ingredients
• Add bananas and eggs. Mix until combined.

4. Add Dry Ingredients
• Sift together flour, salt, and baking soda.
• Mix into batter. Do not overmix.

5. Add Chocolate Chips
• Fold in evenly.

6. Bake
• Pour into 2 greased 9x5 loaf pans.
• Bake 50–55 minutes until toothpick comes out clean.

7. Cool
• Cool 10 minutes in pan, then remove and cool fully.

---

TASTE / TEXTURE NOTES
Moist, rich banana bread with soft crumb and melted chocolate throughout.

WHEN WE LIKE TO MAKE THIS
Weekend baking, breakfast prep, or using ripe bananas.

---

INGREDIENT LIST FOR DATABASE USE
sugar, butter, bananas, eggs, cake flour, salt, baking soda, chocolate chips`,
  },
  {
    category: "Breakfast",
    title: "Banana Chocolate Chip Muffins (Standard)",
    driveDocId: "1rKPkP2APvrJpuWkxSN1qm7OTui1goAKuF0dHxOpHfQg",
    rawText: `RECIPE NAME
Banana Chocolate Chip Muffins (Standard)

CATEGORY
Breakfast / Snack

CUISINE
American

MEAL TYPE
Snack / Kid Food

COOK TIME
16 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs

TAGS
muffins, banana, chocolate chips, kid-friendly, baking

SOURCE
Adapted from Banana Tea Bread

---

INGREDIENTS
• 2 cups granulated sugar
• 1 cup butter, softened
• 6 ripe medium bananas, mashed
• 4 eggs, well beaten
• 2½ cups cake flour, sifted
• 1 tsp salt
• 2 tsp baking soda
• 1 cup chocolate chips

OPTIONAL ADD-INS / SUBSTITUTIONS
• Mini chocolate chips
• Cinnamon or vanilla extract
• Nuts

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 350°F.

2. Make Batter
• Follow same steps as loaf version.

3. Fill Muffin Tin
• Fill standard muffin cups ¾ full.

4. Bake
• Bake 16 minutes or until toothpick comes out clean.

5. Cool
• Let cool slightly before removing.

---

TASTE / TEXTURE NOTES
Soft, moist muffins with rich banana flavor and chocolate in every bite.

WHEN WE LIKE TO MAKE THIS
Great for breakfast, meal prep, or kids snacks.

---

INGREDIENT LIST FOR DATABASE USE
sugar, butter, bananas, eggs, cake flour, salt, baking soda, chocolate chips`,
  },
  {
    category: "Breakfast",
    title: "Banana Chocolate Chip Mini Muffins",
    driveDocId: "1S9Fqm-HH-GRexqBkCm2jiZsH9w2iizB-0K3Y4BtK3uA",
    rawText: `RECIPE NAME
Banana Chocolate Chip Mini Muffins

CATEGORY
Breakfast / Snack

CUISINE
American

MEAL TYPE
Snack / Kid Food

COOK TIME
13 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs

TAGS
mini muffins, banana, chocolate chips, kid-friendly, baking

SOURCE
Adapted from Banana Tea Bread

---

INGREDIENTS
• 2 cups granulated sugar
• 1 cup butter, softened
• 6 ripe medium bananas, mashed
• 4 eggs, well beaten
• 2½ cups cake flour, sifted
• 1 tsp salt
• 2 tsp baking soda
• 1 cup chocolate chips

OPTIONAL ADD-INS / SUBSTITUTIONS
• Mini chocolate chips (best for size)
• Cinnamon or vanilla
• Nuts

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 350°F.

2. Make Batter
• Follow same steps as loaf version.

3. Fill Mini Muffin Tin
• Fill each about ¾ full.

4. Bake
• Bake 13 minutes until set and lightly golden.

5. Cool
• Cool slightly before removing.

---

TASTE / TEXTURE NOTES
Bite-sized, soft banana muffins perfect for kids and quick snacks.

WHEN WE LIKE TO MAKE THIS
Lunchboxes, snacks, or quick grab-and-go.

---

INGREDIENT LIST FOR DATABASE USE
sugar, butter, bananas, eggs, cake flour, salt, baking soda, chocolate chips`,
  },

  // ─────────────────────────────────── Dinner ─────────────────────────────
  {
    category: "Dinner",
    title: "Weeknight Bolognese",
    driveDocId: "1AlZGitnT_kha3W3kcfhhM0l1BR4LSGtbY5W7GcI92XM",
    rawText: `RECIPE NAME
Weeknight Bolognese

CATEGORY
Dinner

CUISINE
Italian

MEAL TYPE
Weeknight Dinner

COOK TIME
30 minutes

KID FRIENDLY
Yes

PROTEIN
Ground Beef

TAGS
pasta, italian, weeknight-dinner, comfort-food, kid-friendly

SOURCE
Food Network – Ina Garten

---

INGREDIENTS
• 2 tbsp olive oil
• 1 lb lean ground sirloin
• 4 tsp minced garlic
• 1 tbsp dried oregano
• ¼ tsp crushed red pepper flakes
• 1¼ cups dry red wine
• 1 can crushed tomatoes (28-oz)
• 2 tbsp tomato paste
• Kosher salt and black pepper, to taste
• ¾ lb dried pasta (orecchiette or small shells)
• ¼ tsp ground nutmeg
• ¼ cup fresh basil, chopped
• ¼ cup heavy cream
• ½ cup Parmesan cheese, grated

OPTIONAL ADD-INS / SUBSTITUTIONS
• Ground turkey can replace beef
• Skip cream for a lighter sauce
• Any short pasta works well

---

INSTRUCTIONS

1. Cook the Meat
• Heat olive oil in a large skillet over medium-high heat.
• Add ground beef and cook 5–7 minutes until browned.

2. Add Seasonings
• Stir in garlic, oregano, and red pepper flakes.
• Cook about 1 minute.

3. Build the Sauce
• Add 1 cup wine and scrape browned bits from the pan.
• Add crushed tomatoes, tomato paste, salt, and pepper.
• Bring to a boil then simmer about 10 minutes.

4. Cook the Pasta
• Meanwhile cook pasta in salted boiling water according to package directions.

5. Finish the Sauce
• Add nutmeg, basil, cream, and remaining wine to the sauce.
• Simmer 8–10 minutes until slightly thickened.

6. Combine and Serve
• Drain pasta and toss with sauce and Parmesan.
• Serve hot with extra cheese.

---

TASTE / TEXTURE NOTES
Rich tomato-meat sauce with a creamy finish and slight warmth from red pepper flakes.

WHEN WE LIKE TO MAKE THIS
Perfect weeknight pasta dinner that still feels comforting and hearty.

---

INGREDIENT LIST FOR DATABASE USE
olive oil, ground beef, garlic, oregano, red pepper flakes, red wine, crushed tomatoes, tomato paste, pasta, nutmeg, basil, heavy cream, parmesan`,
  },
  {
    category: "Dinner",
    title: "Shakshuka",
    driveDocId: "1QeZtzNOhsrqC82oJHzFVO-s2P2DvdzuBSa9nIjj9hZg",
    rawText: `RECIPE NAME
Shakshuka

CATEGORY
Dinner

CUISINE
Middle Eastern / North African

MEAL TYPE
Dinner / Brunch

COOK TIME
35 minutes

KID FRIENDLY
Moderate

PROTEIN
Eggs

TAGS
eggs, tomato, skillet-meal, middle-eastern, one-pan

SOURCE
Food Network Kitchen

---

INGREDIENTS
• 1½ tbsp olive oil
• ½ onion, chopped
• ½ red bell pepper, sliced
• 2 cloves garlic, sliced
• ¾ tsp ground cumin
• ½ tsp paprika
• Pinch red pepper flakes
• Kosher salt and black pepper, to taste
• 1 can whole peeled tomatoes (15-oz), crushed
• 4 eggs
• Fresh cilantro for garnish
• Warm pita bread for serving

OPTIONAL ADD-INS / SUBSTITUTIONS
• Feta cheese can be added
• Spinach can be stirred into the sauce
• Serve with crusty bread instead of pita

---

INSTRUCTIONS

1. Cook the Vegetables
• Heat olive oil in an oven-safe skillet over medium heat.
• Cook onion and bell pepper until tender.

2. Add Spices
• Stir in garlic, cumin, paprika, and red pepper flakes.
• Cook about 1 minute until fragrant.

3. Simmer the Sauce
• Add crushed tomatoes and simmer about 20 minutes until thickened.

4. Add Eggs
• Make small wells in the sauce.
• Crack eggs into the wells.

5. Bake
• Bake at 375°F for 15–18 minutes until egg whites are set.

6. Serve
• Top with cilantro and serve with warm pita.

---

TASTE / TEXTURE NOTES
Savory tomato sauce with warm spices and soft baked eggs.

WHEN WE LIKE TO MAKE THIS
Great skillet dinner or brunch dish.

---

INGREDIENT LIST FOR DATABASE USE
olive oil, onion, red bell pepper, garlic, cumin, paprika, red pepper flakes, tomatoes, eggs, cilantro, pita`,
  },
  {
    category: "Dinner",
    title: "Garlic Roasted Potatoes",
    driveDocId: "1WrgH8irQ_Si0tcHwLSqnnuy8_cjGbA4LJ1DQ1VWTGJU",
    rawText: `RECIPE NAME
Garlic Roasted Potatoes

CATEGORY
Dinner Sides

CUISINE
American

MEAL TYPE
Side Dish

COOK TIME
45–60 minutes

KID FRIENDLY
Yes

PROTEIN
None

TAGS
potatoes, roasted, side-dish, garlic, kid-friendly

SOURCE
Food Network – Ina Garten

---

INGREDIENTS
• 3 lbs small red or white potatoes
• ¼ cup olive oil
• 1½ tsp kosher salt
• 1 tsp black pepper
• 2 tbsp garlic, minced
• 2 tbsp fresh parsley, chopped

OPTIONAL ADD-INS / SUBSTITUTIONS
• Add rosemary or thyme
• Parmesan can be sprinkled after roasting

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 400°F.

2. Prepare Potatoes
• Cut potatoes into halves or quarters.

3. Season
• Toss potatoes with olive oil, salt, pepper, and garlic.

4. Roast
• Spread in a single layer on a sheet pan.
• Roast 45–60 minutes until browned and crisp.
• Flip potatoes a couple times during cooking.

5. Finish
• Toss with parsley and serve hot.

---

TASTE / TEXTURE NOTES
Crispy on the outside, fluffy inside with strong roasted garlic flavor.

WHEN WE LIKE TO MAKE THIS
Great side for almost any dinner.

---

INGREDIENT LIST FOR DATABASE USE
potatoes, olive oil, salt, black pepper, garlic, parsley`,
  },
  {
    category: "Dinner",
    title: "Roasted Tomato Basil Soup",
    driveDocId: "1WXklra-_2DO1t_iBwhd6_lF13W94CS76Popcet4hBvw",
    rawText: `RECIPE NAME
Roasted Tomato Basil Soup

CATEGORY
Dinner

CUISINE
American / Italian

MEAL TYPE
Soup / Weeknight Dinner

COOK TIME
35–45 minutes

KID FRIENDLY
Yes

PROTEIN
None

TAGS
soup, tomato, comfort-food, vegetarian, kid-friendly

SOURCE
What's Gaby Cooking – Gaby Dalkin

---

INGREDIENTS
• 2 tbsp unsalted butter
• 1 tbsp olive oil
• 1 large yellow onion, diced
• ¼ cup all-purpose flour
• 2 cans roasted tomatoes (28-oz each)
• 2 roasted red bell peppers
• ¾ cup chicken stock
• Fresh basil leaves, to taste
• Salt and pepper, to taste
• Heavy cream (optional)

OPTIONAL ADD-INS / SUBSTITUTIONS
• Vegetable stock instead of chicken stock
• Parmesan garnish
• Serve with grilled cheese

---

INSTRUCTIONS

1. Cook Aromatics
• Melt butter with olive oil in a large pot.
• Add onions and cook until soft.

2. Make Roux
• Stir in flour and cook briefly.

3. Build Soup
• Add tomatoes, roasted peppers, and chicken stock.

4. Simmer
• Cook about 15–20 minutes.

5. Blend
• Blend soup until smooth.

6. Finish
• Stir in basil and cream if using.
• Season with salt and pepper.

---

TASTE / TEXTURE NOTES
Rich roasted tomato flavor with creamy texture and bright basil finish.

WHEN WE LIKE TO MAKE THIS
Cold nights, easy dinner with grilled cheese.

---

INGREDIENT LIST FOR DATABASE USE
butter, olive oil, onion, flour, roasted tomatoes, red bell peppers, chicken stock, basil, cream`,
  },
  {
    category: "Dinner",
    title: "White Chicken Chili",
    driveDocId: "1v9Z0gBC9S-xpjRyGnSD2vIuJtyz6bYRlG1YMoRPZ6YY",
    rawText: `RECIPE NAME
White Chicken Chili

CATEGORY
Dinner

CUISINE
American / Tex-Mex

MEAL TYPE
Soup / Comfort Dinner

COOK TIME
40–45 minutes

KID FRIENDLY
Yes

PROTEIN
Chicken, Beans

TAGS
chili, soup, chicken, comfort-food, kid-friendly

SOURCE
What's Gaby Cooking – Gaby Dalkin

---

INGREDIENTS
• 2 tbsp olive oil
• 1 yellow onion, diced
• 3 cloves garlic, minced
• 4 cups chicken broth
• 2 cans diced green chiles (4-oz each)
• 1 tsp ground cumin
• 1 tsp coriander
• 1 tsp oregano
• 1 tsp chili powder
• ½ tsp paprika
• ¼ tsp cayenne pepper
• 2 tbsp lime juice
• 2 cans white beans (15-oz each), drained
• ½ cup sour cream
• 1 cup corn
• 3 cups cooked shredded chicken

OPTIONAL ADD-INS / SUBSTITUTIONS
• Rotisserie chicken
• Avocado topping
• Tortilla chips or cilantro garnish

---

INSTRUCTIONS

1. Sauté Base
• Heat olive oil and cook onion until soft.

2. Add Garlic & Spices
• Stir in garlic and spices.

3. Build Chili
• Add broth, beans, green chiles, corn, and chicken.

4. Simmer
• Cook about 20 minutes.

5. Finish
• Stir in sour cream and lime juice.

6. Serve
• Top with avocado, cilantro, or chips.

---

TASTE / TEXTURE NOTES
Creamy chili with mild heat, tender chicken, and hearty beans.

WHEN WE LIKE TO MAKE THIS
Cold weather dinners or easy make-ahead meals.

---

INGREDIENT LIST FOR DATABASE USE
olive oil, onion, garlic, chicken broth, green chiles, cumin, coriander, oregano, chili powder, paprika, cayenne, lime juice, white beans, sour cream, corn, chicken`,
  },
  {
    category: "Dinner",
    title: "Butternut Squash Lasagna",
    driveDocId: "14CJzFgoLR83kxQdVE5trTBkBTFsWVAD9OsfkGOCKedk",
    rawText: `RECIPE NAME
Butternut Squash Lasagna

CATEGORY
Dinner

CUISINE
Italian / American

MEAL TYPE
Dinner / Comfort Meal

COOK TIME
~1 hour

KID FRIENDLY
Yes

PROTEIN
Cheese

TAGS
lasagna, vegetarian, comfort-food, fall-dinner

SOURCE
What's Gaby Cooking – Gaby Dalkin

---

INGREDIENTS
• 1 butternut squash, peeled and cubed
• 3 tbsp olive oil
• 3 cloves garlic, minced
• 4 cups fresh spinach
• 1 lemon (zest and juice)
• 1 box lasagna noodles
• 1 lb fresh mozzarella
• 1 cup Parmesan cheese, grated
• 4 tbsp butter
• ¼ cup all-purpose flour
• 3 cups whole milk
• 1 bay leaf
• ¼ tsp nutmeg
• Salt and pepper, to taste

OPTIONAL ADD-INS / SUBSTITUTIONS
• Swap squash with roasted sweet potatoes
• Add sausage for a meat version

---

INSTRUCTIONS

1. Roast Squash
• Toss squash with oil and roast until tender.

2. Make Béchamel
• Melt butter, whisk in flour, add milk and spices.

3. Cook Spinach
• Sauté spinach with garlic and lemon.

4. Assemble
• Layer béchamel, noodles, squash, spinach, and cheese.

5. Bake
• Bake until bubbly and golden.

---

TASTE / TEXTURE NOTES
Creamy lasagna with sweet roasted squash and cheesy layers.

WHEN WE LIKE TO MAKE THIS
Fall dinners or vegetarian main course.

---

INGREDIENT LIST FOR DATABASE USE
butternut squash, olive oil, garlic, spinach, lemon, lasagna noodles, mozzarella, parmesan, butter, flour, milk, bay leaf, nutmeg`,
  },
  {
    category: "Dinner",
    title: "Chicken Parmesan Gnocchi Bake",
    driveDocId: "1nVnr_RhKhJmKV_wZnTnRBmMlDo8V9bifraJ_H3qEg6E",
    rawText: `RECIPE NAME
Chicken Parmesan Gnocchi Bake

CATEGORY
Dinner

CUISINE
Italian

MEAL TYPE
Weeknight Dinner

COOK TIME
40 minutes

KID FRIENDLY
Yes

PROTEIN
Chicken, Cheese

TAGS
gnocchi, pasta-bake, chicken, italian, kid-friendly

SOURCE
What's Gaby Cooking – Gaby Dalkin

---

INGREDIENTS
• 1 lb plain gnocchi
• 2 tbsp olive oil
• 1 yellow onion, diced
• 3 cloves garlic, minced
• 1 lb ground chicken
• 3 cups marinara sauce
• ¼ tsp red pepper flakes
• 2 cups mozzarella cheese, shredded
• ½ cup Parmesan cheese, grated
• 1 ball burrata
• 2 tbsp fresh basil or oregano

OPTIONAL ADD-INS / SUBSTITUTIONS
• Ground turkey instead of chicken
• Ricotta instead of burrata

---

INSTRUCTIONS

1. Cook Gnocchi
• Boil gnocchi until tender.

2. Cook Chicken
• Sauté onion and garlic, then add ground chicken.

3. Build Sauce
• Stir in marinara and red pepper flakes.

4. Combine
• Add gnocchi and parmesan.

5. Bake
• Top with mozzarella and bake until bubbly.

6. Finish
• Add burrata and herbs before serving.

---

TASTE / TEXTURE NOTES
Cheesy baked gnocchi with chicken parmesan flavors.

WHEN WE LIKE TO MAKE THIS
Easy weeknight comfort dinner.

---

INGREDIENT LIST FOR DATABASE USE
gnocchi, olive oil, onion, garlic, ground chicken, marinara sauce, red pepper flakes, mozzarella, parmesan, burrata, basil`,
  },
  {
    category: "Dinner",
    title: "Skillet Lemon Rosemary Turkey Meatballs",
    driveDocId: "1Agg7kiXFdIYw7qZmTYH3Qs3DybbVWM_zd0eOa-yogJg",
    rawText: `RECIPE NAME
Skillet Lemon Rosemary Turkey Meatballs

CATEGORY
Dinner

CUISINE
Mediterranean / American

MEAL TYPE
Weeknight Dinner

COOK TIME
30 minutes

KID FRIENDLY
Yes

PROTEIN
Turkey

TAGS
meatballs, turkey, skillet-meal, healthy, kid-friendly

SOURCE
Recipe Runner

---

INGREDIENTS
• 1 lb ground turkey
• 1 egg
• ½ cup panko breadcrumbs
• 2 cloves garlic, minced
• 1 tbsp lemon zest
• 1 tbsp fresh rosemary, chopped
• ¼ cup Parmesan cheese, grated
• 2 tbsp olive oil
• Salt and pepper, to taste

OPTIONAL ADD-INS / SUBSTITUTIONS
• Ground chicken instead of turkey
• Serve over pasta or rice

---

INSTRUCTIONS

1. Make Meatballs
• Mix turkey, egg, breadcrumbs, garlic, lemon zest, rosemary, and parmesan.

2. Form
• Shape into small meatballs.

3. Cook
• Heat olive oil in a skillet and cook meatballs until browned and cooked through.

4. Serve
• Serve with vegetables, pasta, or rice.

---

TASTE / TEXTURE NOTES
Bright lemon flavor with herb-forward savory turkey meatballs.

WHEN WE LIKE TO MAKE THIS
Quick healthy weeknight dinner.

---

INGREDIENT LIST FOR DATABASE USE
ground turkey, egg, breadcrumbs, garlic, lemon zest, rosemary, parmesan, olive oil`,
  },
  {
    category: "Dinner",
    title: "Roasted Beef Tenderloin",
    driveDocId: "1DN13TWpOXwwJaQ2eFxnx1avyEJa494Rvh6iQPDuaNI0",
    rawText: `RECIPE NAME
Roasted Beef Tenderloin

CATEGORY
Dinner

CUISINE
American

MEAL TYPE
Dinner / Holiday Meal

COOK TIME
22–25 minutes (plus resting time)

KID FRIENDLY
Yes

PROTEIN
Beef

TAGS
beef, tenderloin, roast, holiday-dinner, kid-friendly

SOURCE
House Recipe

---

INGREDIENTS
• 1 whole beef tenderloin (4–5 lbs), trimmed and tied
• 2 tbsp unsalted butter, room temperature
• 1 tbsp kosher salt
• 1 tbsp black pepper, coarsely ground

OPTIONAL ADD-INS / SUBSTITUTIONS
• Garlic powder or minced garlic can be added for extra flavor
• Fresh rosemary or thyme can be rubbed on before roasting
• Olive oil can be used instead of butter

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 500°F.

2. Prepare the Beef
• Place the beef tenderloin on a baking sheet.
• Pat the outside dry with a paper towel.

3. Season
• Spread the butter evenly over the outside of the beef with your hands.
• Sprinkle the salt and pepper evenly over the meat.

4. Roast
• Roast in the oven for 22 minutes for rare, 25 minutes for medium-rare.

5. Rest the Meat
• Remove the beef from the oven.
• Cover tightly with aluminum foil.
• Let rest at room temperature for 20 minutes.

6. Slice and Serve
• Remove the strings.
• Slice the tenderloin thickly and serve.

---

TASTE / TEXTURE NOTES
Very tender and juicy roast with a simple salt-and-pepper crust.

WHEN WE LIKE TO MAKE THIS
Great for special dinners, holidays, or entertaining.

---

INGREDIENT LIST FOR DATABASE USE
beef tenderloin, butter, kosher salt, black pepper`,
  },
  {
    category: "Dinner",
    title: "Pick Up Stix House Special Chicken",
    driveDocId: "1p89mAMVtHxEzQDLrBtuuPjsDf5YMWPKqZgr54Z7BpYE",
    rawText: `RECIPE NAME
Pick Up Stix House Special Chicken

CATEGORY
Dinner

CUISINE
Asian / Chinese-Inspired

MEAL TYPE
Weeknight Dinner / Stir Fry

COOK TIME
30 minutes

KID FRIENDLY
Yes

PROTEIN
Chicken

TAGS
chicken, stir-fry, asian, copycat-recipe, kid-friendly

SOURCE
Key Ingredient – Pick Up Stix Copycat Recipe

---

INGREDIENTS
• 1 lb chicken (breast or thigh), cut into bite-size pieces
• ½ cup cornstarch
• 3 tbsp peanut oil (for cooking)
• 1 tsp sesame oil
• 2 cloves garlic, minced
• 1 tbsp fresh ginger, minced
• 3 spring onions, sliced thin
• 3 tbsp soy sauce
• ¾ cup water
• 1 tbsp cornstarch
• 2 tbsp water (for slurry)

OPTIONAL ADD-INS / SUBSTITUTIONS
• Add vegetables like broccoli, bell peppers, or snap peas
• Sesame seeds for garnish
• Red chili flakes for extra spice

---

INSTRUCTIONS

1. Prepare the Sauce
• In a bowl combine sesame oil, garlic, ginger, spring onions, soy sauce, and water.

2. Coat the Chicken
• Place chicken pieces in a bag with cornstarch and shake until evenly coated.

3. Cook the Chicken
• Heat peanut oil in a wok or large skillet over high heat.
• Stir-fry the coated chicken pieces until golden and cooked through.

4. Add the Sauce
• Pour the prepared sauce into the pan with the chicken.

5. Thicken the Sauce
• Mix 1 tbsp cornstarch with 2 tbsp water to create a slurry.
• Add to the pan and cook until the sauce thickens.

6. Finish and Serve
• Toss everything together until the chicken is coated.
• Garnish with the green parts of the onions and serve over rice.

---

TASTE / TEXTURE NOTES
Savory stir-fried chicken coated in a glossy soy-garlic sauce with hints of ginger and sesame.

WHEN WE LIKE TO MAKE THIS
Great weeknight dinner served over rice with simple vegetables.

---

INGREDIENT LIST FOR DATABASE USE
chicken, cornstarch, peanut oil, sesame oil, garlic, ginger, green onions, soy sauce, water`,
  },

  // ─────────────────────────────────── Desserts ───────────────────────────
  {
    category: "Desserts",
    title: "Skillet Chocolate Chip Cookie",
    driveDocId: "1GOjIHClzJQ59CNV_-UG8exooigPSTtyNvazghCSCzwE",
    rawText: `RECIPE NAME
Skillet Chocolate Chip Cookie

CATEGORY
Dessert

CUISINE
American

MEAL TYPE
Dessert / Sharing Dessert

COOK TIME
18–22 minutes

KID FRIENDLY
Yes

PROTEIN
Eggs

TAGS
cookies, skillet, dessert, chocolate-chip, kid-friendly, easy

SOURCE
oururbanfamilyfarm (Instagram)

---

INGREDIENTS
• 1 cup butter (2 sticks), melted
• 1 cup brown sugar
• ½ cup granulated sugar
• 2 eggs
• 2 tsp vanilla extract
• 2 cups all-purpose flour
• 1 tsp baking soda
• ½ tsp salt
• 2 cups chocolate chips

OPTIONAL ADD-INS / SUBSTITUTIONS
• Dark chocolate chips
• Chopped walnuts or pecans
• Flaky sea salt on top
• Serve with vanilla ice cream

---

INSTRUCTIONS

1. Preheat Oven
• Preheat oven to 350°F.

2. Melt Butter
• Melt butter directly in a large oven-safe skillet (cast iron preferred).

3. Mix Sugars
• Add brown sugar and granulated sugar directly into the skillet.
• Stir to combine.

4. Add Wet Ingredients
• Stir in eggs and vanilla until smooth.

5. Add Dry Ingredients
• Add flour, baking soda, and salt.
• Mix until just combined.

6. Add Chocolate Chips
• Fold in chocolate chips evenly.

7. Bake
• Bake for 18–22 minutes until edges are golden and center is soft.

8. Serve
• Serve warm directly from the skillet.

---

TASTE / TEXTURE NOTES
Crispy edges with a gooey, soft center — classic skillet cookie texture.

WHEN WE LIKE TO MAKE THIS
Perfect for quick desserts, sharing, or when you want something warm and indulgent fast.

---

INGREDIENT LIST FOR DATABASE USE
butter, brown sugar, sugar, eggs, vanilla extract, flour, baking soda, salt, chocolate chips`,
  },
  {
    category: "Desserts",
    title: "Homemade Whipped Cream",
    driveDocId: "1-6u8MWu3_DQrqESw62M7-UZQORmm5cVL9uR0LUtiWp4",
    rawText: `RECIPE NAME
Homemade Whipped Cream

CATEGORY
Dessert

CUISINE
American

MEAL TYPE
Dessert Topping

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Dairy

TAGS
dessert, topping, whipped-cream

SOURCE
General Baking Technique

---

INGREDIENTS
• 1 cup heavy whipping cream
• 2 tbsp powdered sugar
• 1 tsp vanilla extract

OPTIONAL ADD-INS / SUBSTITUTIONS
• Maple syrup instead of sugar
• Almond extract variation

---

INSTRUCTIONS

1. Add Ingredients
• Add cream, sugar, and vanilla to a bowl.

2. Whip
• Beat with mixer until soft peaks form.

3. Serve
• Use immediately or refrigerate.

---

TASTE / TEXTURE NOTES
Light, fluffy, and lightly sweet.

WHEN WE LIKE TO MAKE THIS
Dessert topping for shortcakes, pies, or fruit.

---

INGREDIENT LIST FOR DATABASE USE
heavy cream, powdered sugar, vanilla`,
  },
  {
    category: "Desserts",
    title: "Strawberry Blueberry Shortcakes",
    driveDocId: "1AVJAGsLDTNqGqhTkLtGY0A0OEP2L-7035KrvklswXyg",
    rawText: `RECIPE NAME
Strawberry Blueberry Shortcakes

CATEGORY
Dessert

CUISINE
American

MEAL TYPE
Dessert

COOK TIME
30 minutes

KID FRIENDLY
Yes

PROTEIN
Dairy

TAGS
dessert, berries, shortcake, summer-dessert

SOURCE
What's Gaby Cooking – Gaby Dalkin

---

INGREDIENTS
• 2 cups fresh strawberries, hulled and sliced
• 1 cup fresh blueberries
• ¼ cup sugar
• 2 cups all-purpose flour
• 1 tbsp baking powder
• ½ tsp salt
• ½ cup butter, cold and cubed
• ¾ cup milk
• 1 cup whipped cream

OPTIONAL ADD-INS / SUBSTITUTIONS
• Lemon zest in berries
• Vanilla whipped cream

---

INSTRUCTIONS

1. Prepare Berries
• Toss strawberries and blueberries with sugar.

2. Make Shortcakes
• Mix flour, baking powder, salt, and butter.

3. Add Liquid
• Add milk or cream to form dough.

4. Bake
• Bake shortcakes until golden.

5. Assemble
• Slice shortcake, add berries and whipped cream.

---

TASTE / TEXTURE NOTES
Buttery biscuits with sweet berries and fluffy whipped cream.

WHEN WE LIKE TO MAKE THIS
Summer dessert or family gatherings.

---

INGREDIENT LIST FOR DATABASE USE
strawberries, blueberries, sugar, flour, baking powder, butter, milk, whipped cream`,
  },
  {
    category: "Desserts",
    title: "Cookies and Cream Milkshake",
    driveDocId: "1B6fLU8MZ5SkRXiaxchdtTEt6KQRFRNWGM6N3-CkeCJ0",
    rawText: `RECIPE NAME
Cookies and Cream Milkshake

CATEGORY
Smoothie / Dessert Drink

CUISINE
American

MEAL TYPE
Snack / Dessert

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Milk

TAGS
milkshake, dessert, kid-friendly, quick, cookies-and-cream

---

INGREDIENTS
• ½ cup vanilla ice cream
• 1 Oreo cookie
• ¼ cup milk
• ¼ cup yogurt

OPTIONAL ADD-INS / SUBSTITUTIONS
• Add an extra Oreo for stronger cookies-and-cream flavor
• Greek yogurt can be used for more protein
• Top with whipped cream and crushed Oreos

---

INSTRUCTIONS

1. Add Ingredients
• Place vanilla ice cream, Oreo cookie, milk, and yogurt into a blender.

2. Blend
• Blend on high until completely smooth and creamy.

3. Adjust Texture
• If the milkshake is too thick, add a small splash of milk and blend again.

4. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Creamy milkshake with classic cookies-and-cream flavor. The yogurt adds a slight tang and extra creaminess.

WHEN WE LIKE TO MAKE THIS
Great as a quick dessert for kids or a fun afternoon treat.

---

INGREDIENT LIST FOR DATABASE USE
vanilla ice cream, oreo cookie, milk, yogurt`,
  },

  // ─────────────────────────────────── Smoothies ──────────────────────────
  {
    category: "Smoothies",
    title: "Base Milkshake Formula",
    driveDocId: "1TGKBfVNDXr_rxaLOztYLG1uhraMRvEbkRGYLgQ0gpVI",
    rawText: `RECIPE NAME
Base Milkshake Formula (8 oz)

CATEGORY
Dessert / Smoothie

CUISINE
American

MEAL TYPE
Snack / Dessert Drink

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Milk, Yogurt

TAGS
milkshake, base-recipe, dessert-drink, kid-friendly

SOURCE
House Recipe

---

INGREDIENTS
• ½ cup ice cream
• ¼ cup whole milk
• ¼ cup Greek yogurt (or regular yogurt)

OPTIONAL ADD-INS / SUBSTITUTIONS
• 1–2 tbsp peanut butter
• 1 tbsp honey or maple syrup
• 1 tbsp avocado for healthy fat
• cocoa powder for chocolate flavor
• fruit for flavor variations

---

INSTRUCTIONS

1. Add Ingredients
• Add ice cream, milk, and yogurt to a blender.

2. Blend
• Blend until smooth and creamy.

3. Adjust Texture
• Add a splash of milk if needed.

4. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Creamy milkshake-style drink that can easily be adapted with fruit, chocolate, or nut butters.

WHEN WE LIKE TO MAKE THIS
Base recipe for building high-calorie milkshakes and smoothies.

---

INGREDIENT LIST FOR DATABASE USE
ice cream, milk, yogurt`,
  },
  {
    category: "Smoothies",
    title: "Banana Cream Milkshake",
    driveDocId: "1fhfrLKiTdgO54EGbRIt7uovwdIk1YLJZkCPXaNojKNc",
    rawText: `RECIPE NAME
Banana Cream Milkshake

CATEGORY
Dessert / Smoothie

CUISINE
American

MEAL TYPE
Snack / Dessert Drink

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Milk, Yogurt

TAGS
milkshake, banana, dessert, kid-friendly

SOURCE
House Recipe

---

INGREDIENTS
• ½ banana
• ½ cup vanilla ice cream
• ¼ cup milk
• ¼ cup yogurt
• Splash vanilla extract

OPTIONAL ADD-INS / SUBSTITUTIONS
• Peanut butter for extra calories
• Cinnamon for flavor

---

INSTRUCTIONS

1. Add Ingredients
• Add banana, ice cream, milk, yogurt, and vanilla to a blender.

2. Blend
• Blend until smooth.

3. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Very smooth milkshake thanks to the banana, with classic banana cream flavor.

WHEN WE LIKE TO MAKE THIS
Great quick dessert or calorie booster.

---

INGREDIENT LIST FOR DATABASE USE
banana, vanilla ice cream, milk, yogurt, vanilla extract`,
  },
  {
    category: "Smoothies",
    title: "Chocolate Banana Milkshake",
    driveDocId: "1EUX6me20QcIirXlZHDbZAeQqEWEh6uWJXjqoIMYbeH8",
    rawText: `RECIPE NAME
Chocolate Banana Milkshake

CATEGORY
Dessert / Smoothie

CUISINE
American

MEAL TYPE
Snack / Dessert Drink

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Milk, Yogurt

TAGS
milkshake, chocolate, banana, dessert, kid-friendly

SOURCE
House Recipe

---

INGREDIENTS
• ½ banana
• ½ cup chocolate ice cream
• ¼ cup milk
• ¼ cup yogurt

OPTIONAL ADD-INS / SUBSTITUTIONS
• Cocoa powder for stronger chocolate flavor
• Peanut butter for extra richness

---

INSTRUCTIONS

1. Add Ingredients
• Add banana, chocolate ice cream, milk, and yogurt to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Chocolate milkshake flavor balanced with natural sweetness from banana.

WHEN WE LIKE TO MAKE THIS
Dessert-style smoothie or treat for kids.

---

INGREDIENT LIST FOR DATABASE USE
banana, chocolate ice cream, milk, yogurt`,
  },
  {
    category: "Smoothies",
    title: "Strawberry Shortcake Milkshake",
    driveDocId: "1ZOh7ext7wsk3JCAW-vWhFwq2qythLIaEBaJDxv6m_x8",
    rawText: `RECIPE NAME
Strawberry Shortcake Milkshake

CATEGORY
Dessert / Smoothie

CUISINE
American

MEAL TYPE
Snack / Dessert Drink

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Milk, Yogurt

TAGS
milkshake, strawberry, dessert, kid-friendly

SOURCE
House Recipe

---

INGREDIENTS
• ½ cup vanilla ice cream
• ½ cup frozen strawberries
• ¼ cup whole milk
• ¼ cup yogurt

OPTIONAL ADD-INS / SUBSTITUTIONS
• Graham cracker crumbs for shortcake flavor
• Honey for additional sweetness

---

INSTRUCTIONS

1. Add Ingredients
• Add ice cream, strawberries, milk, and yogurt to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Very fruit-forward milkshake with a creamy strawberry dessert flavor.

WHEN WE LIKE TO MAKE THIS
Great afternoon treat or light dessert.

---

INGREDIENT LIST FOR DATABASE USE
vanilla ice cream, strawberries, milk, yogurt`,
  },
  {
    category: "Smoothies",
    title: "Mango Lassi Milkshake",
    driveDocId: "1UkKinpMoGGPcpevQa6-91QuSVWJujthePAwlF2ryIBk",
    rawText: `RECIPE NAME
Mango Lassi Milkshake

CATEGORY
Dessert / Smoothie

CUISINE
Indian-Inspired

MEAL TYPE
Snack / Dessert Drink

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Milk

TAGS
milkshake, mango, tropical, kid-friendly

SOURCE
House Recipe

---

INGREDIENTS
• ½ cup frozen mango
• ½ cup vanilla ice cream
• ¼ cup yogurt
• ¼ cup milk

OPTIONAL ADD-INS / SUBSTITUTIONS
• Pinch cardamom for authentic lassi flavor
• Honey for added sweetness

---

INSTRUCTIONS

1. Add Ingredients
• Add mango, ice cream, yogurt, and milk to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Bright tropical mango flavor with creamy milkshake texture.

WHEN WE LIKE TO MAKE THIS
Refreshing sweet smoothie or dessert.

---

INGREDIENT LIST FOR DATABASE USE
mango, vanilla ice cream, yogurt, milk`,
  },
  {
    category: "Smoothies",
    title: "Vanilla Weight-Gain Milkshake",
    driveDocId: "1OZqjIPBg6Y7S-JJs5JAsMPVt6FFF6eeI3mSx0ke2DVg",
    rawText: `RECIPE NAME
Vanilla Weight-Gain Milkshake

CATEGORY
Smoothie / Shake

CUISINE
American

MEAL TYPE
Bedtime Shake / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Milk, Yogurt

TAGS
smoothie, weight-gain, high-calorie, bedtime, kid-friendly

---

INGREDIENTS
• ½ cup whole milk
• ¼ cup heavy cream
• ½ banana
• ½ cup yogurt
• Drizzle honey

OPTIONAL ADD-INS / SUBSTITUTIONS
• Vanilla extract can enhance flavor
• Peanut butter can increase calories

---

INSTRUCTIONS

1. Add Ingredients
• Add milk, cream, banana, yogurt, and honey to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Very creamy milkshake-style smoothie with rich vanilla flavor.

WHEN WE LIKE TO MAKE THIS
Great bedtime calorie booster or when extra calories are needed.

---

INGREDIENT LIST FOR DATABASE USE
whole milk, heavy cream, banana, yogurt, honey`,
  },
  {
    category: "Smoothies",
    title: "Strawberry Cheesecake Smoothie",
    driveDocId: "1HE-nMe20wh43R61Zx_uBr1GjN0afTBB0CjZZIyqfrDs",
    rawText: `RECIPE NAME
Strawberry Cheesecake Smoothie

CATEGORY
Smoothie

CUISINE
American

MEAL TYPE
Snack / Dessert Smoothie

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Cream Cheese

TAGS
smoothie, dessert, strawberries, cheesecake, kid-friendly

---

INGREDIENTS
• ½ cup frozen strawberries
• ½ cup yogurt
• ¼ cup cream cheese
• ½ cup milk
• Drizzle honey

OPTIONAL ADD-INS / SUBSTITUTIONS
• Vanilla extract can enhance cheesecake flavor
• Greek yogurt can increase protein

---

INSTRUCTIONS

1. Add Ingredients
• Add strawberries, yogurt, cream cheese, milk, and honey to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Creamy dessert-style smoothie that tastes similar to strawberry cheesecake.

WHEN WE LIKE TO MAKE THIS
Great as a sweet snack or dessert.

---

INGREDIENT LIST FOR DATABASE USE
strawberries, yogurt, cream cheese, milk, honey`,
  },
  {
    category: "Smoothies",
    title: "Chocolate Peanut Butter Smoothie",
    driveDocId: "1J92c4dUjer0xqozc-R8erS117oP_pnANF_ZBWqyqHhE",
    rawText: `RECIPE NAME
Chocolate Peanut Butter Smoothie

CATEGORY
Smoothie

CUISINE
American

MEAL TYPE
Dinner Smoothie / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Milk, Peanut Butter

TAGS
smoothie, chocolate, high-calorie, kid-friendly, peanut-butter

---

INGREDIENTS
• 1 frozen banana
• ½ cup milk
• ½ cup yogurt
• 1 tbsp peanut butter
• 1 tsp cocoa powder

OPTIONAL ADD-INS / SUBSTITUTIONS
• Add chocolate chips for a dessert version
• Almond butter can replace peanut butter

---

INSTRUCTIONS

1. Add Ingredients
• Add banana, milk, yogurt, peanut butter, and cocoa powder to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Tastes very similar to a chocolate milkshake with peanut butter richness.

WHEN WE LIKE TO MAKE THIS
Great as a dinner smoothie or dessert-style treat.

---

INGREDIENT LIST FOR DATABASE USE
banana, milk, yogurt, peanut butter, cocoa powder`,
  },
  {
    category: "Smoothies",
    title: "Tropical Cream Smoothie",
    driveDocId: "1oBw4JG2Eh9h4aeH9STC5pAirleezVPxHGdC9bIAzNG8",
    rawText: `RECIPE NAME
Tropical Cream Smoothie

CATEGORY
Smoothie

CUISINE
Tropical

MEAL TYPE
Lunch / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt

TAGS
smoothie, tropical, high-calorie, kid-friendly, creamy

---

INGREDIENTS
• ½ cup pineapple or mango
• ½ banana
• ½ cup coconut milk
• ¼ avocado
• ½ cup yogurt

OPTIONAL ADD-INS / SUBSTITUTIONS
• Honey or maple syrup can add sweetness
• Mango can replace pineapple for a smoother flavor

---

INSTRUCTIONS

1. Add Ingredients
• Add all ingredients to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Rich tropical smoothie with a creamy texture and mild coconut flavor.

WHEN WE LIKE TO MAKE THIS
Great for warm days or when craving tropical flavors.

---

INGREDIENT LIST FOR DATABASE USE
pineapple or mango, banana, coconut milk, avocado, yogurt`,
  },
  {
    category: "Smoothies",
    title: "Banana Peanut Butter Milkshake Smoothie",
    driveDocId: "1pUvgL0v6NZHcPaMbns2XCuXcZkXOtfNmneiCWOXFXxQ",
    rawText: `RECIPE NAME
Banana Peanut Butter Milkshake Smoothie

CATEGORY
Smoothie

CUISINE
American

MEAL TYPE
Breakfast / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Milk, Peanut Butter

TAGS
smoothie, breakfast, kid-friendly, high-calorie, peanut-butter

---

INGREDIENTS
• 1 frozen banana
• ½ cup whole milk
• ½ cup yogurt
• 1 tbsp peanut butter
• 1 tsp honey

OPTIONAL ADD-INS / SUBSTITUTIONS
• Add cocoa powder for a chocolate peanut butter version
• Almond butter can replace peanut butter
• Oat milk can replace dairy milk

---

INSTRUCTIONS

1. Add Ingredients
• Add banana, milk, yogurt, peanut butter, and honey to a blender.

2. Blend
• Blend until completely smooth.

3. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Rich, creamy smoothie with a milkshake-like banana peanut butter flavor.

WHEN WE LIKE TO MAKE THIS
Great breakfast smoothie or filling snack.

---

INGREDIENT LIST FOR DATABASE USE
banana, milk, yogurt, peanut butter, honey`,
  },
  {
    category: "Smoothies",
    title: "Berry Cream Smoothie",
    driveDocId: "1cKjrpfymYW0PLdFwZxrdOzvmT0ESBS9tP-4A_SYEeXc",
    rawText: `RECIPE NAME
Berry Cream Smoothie

CATEGORY
Smoothie

CUISINE
Healthy

MEAL TYPE
Breakfast / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Milk

TAGS
smoothie, breakfast, kid-friendly, high-calorie, berries

---

INGREDIENTS
• ½ cup frozen berries
• ½ banana
• ½ cup whole milk yogurt
• 1 tbsp peanut butter
• ½ cup whole milk or almond milk

OPTIONAL ADD-INS / SUBSTITUTIONS
• Add chia seeds or hemp hearts for extra calories
• Maple syrup or honey can be added for sweetness
• Greek yogurt can replace regular yogurt for more protein

---

INSTRUCTIONS

1. Add Ingredients
• Add berries, banana, yogurt, peanut butter, and milk to a blender.

2. Blend
• Blend until smooth and creamy.

3. Adjust Texture
• Add additional milk if needed to reach desired consistency.

4. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Very creamy and lightly sweet with a classic berry smoothie flavor. Extremely kid friendly.

WHEN WE LIKE TO MAKE THIS
Great for breakfast or quick morning nutrition.

---

INGREDIENT LIST FOR DATABASE USE
frozen berries, banana, yogurt, peanut butter, milk`,
  },
  {
    category: "Smoothies",
    title: "Mango Avocado Smoothie",
    driveDocId: "1uX--Yr-0GU5IRgOdAU6dkJfib4aj6IDNDEm-Z8ZFGg8",
    rawText: `RECIPE NAME
Mango Avocado Smoothie

CATEGORY
Smoothie

CUISINE
Healthy

MEAL TYPE
Lunch / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Milk

TAGS
smoothie, healthy-fats, kid-friendly, mango, creamy

---

INGREDIENTS
• ½ cup frozen mango
• ¼ avocado
• ½ cup yogurt
• ½ cup milk
• Drizzle honey

OPTIONAL ADD-INS / SUBSTITUTIONS
• Banana can replace avocado for a sweeter version
• Coconut milk can replace regular milk for a tropical flavor

---

INSTRUCTIONS

1. Add Ingredients
• Add mango, avocado, yogurt, milk, and honey to a blender.

2. Blend
• Blend until smooth and creamy.

3. Serve
• Serve immediately.

---

TASTE / TEXTURE NOTES
Very smooth and creamy with a mild tropical flavor.

WHEN WE LIKE TO MAKE THIS
Great midday smoothie when something light but filling is needed.

---

INGREDIENT LIST FOR DATABASE USE
mango, avocado, yogurt, milk, honey`,
  },
  {
    category: "Smoothies",
    title: "Super Creamy Avocado Smoothie",
    driveDocId: "1mI1Kez-OHeNg-d70YN1DmWAj-7eBCowRI9HeRtdjrns",
    rawText: `RECIPE NAME
Super Creamy Avocado Smoothie

CATEGORY
Smoothie

CUISINE
Healthy

MEAL TYPE
Breakfast / Snack

COOK TIME
5 minutes

KID FRIENDLY
Yes

PROTEIN
Yogurt, Hemp Hearts

TAGS
smoothie, kid-friendly, healthy-fats, quick-meal, breakfast

---

INGREDIENTS
• 1 cup frozen mango or berries
• ½ avocado
• ½ cup 5% yogurt
• 1 tbsp hemp hearts
• ¾ cup almond milk
• Drizzle honey (optional)

OPTIONAL ADD-INS / SUBSTITUTIONS
• Banana can be added for extra sweetness
• Chia seeds can be added for additional fiber and omega-3s
• Regular milk or oat milk can replace almond milk
• Peanut butter can be added for extra protein and richness

---

INSTRUCTIONS

1. Add Ingredients
• Place frozen fruit, avocado, yogurt, hemp hearts, and almond milk into a blender.

2. Blend
• Blend on high until completely smooth and creamy.

3. Adjust Sweetness
• Taste and add a small drizzle of honey if additional sweetness is desired.

4. Serve
• Pour into a glass and serve immediately.

---

TASTE / TEXTURE NOTES
Extremely creamy and thick smoothie with a milkshake-like texture thanks to the avocado and yogurt.

WHEN WE LIKE TO MAKE THIS
Great for quick breakfasts, afternoon snacks, or a filling smoothie for kids.

---

INGREDIENT LIST FOR DATABASE USE
frozen mango or berries, avocado, yogurt, hemp hearts, almond milk, honey`,
  },

  // ─────────────────────────────────── Speciality Foods ───────────────────
  {
    category: "Speciality Foods",
    title: "Hamantaschen – Never Dry Version",
    driveDocId: "1-FinNgBqXgDExqozt5EGMlOi7HhzgNDxhIax9T1NgoY",
    rawText: `RECIPE NAME
Hamantaschen – Never Dry Version

CATEGORY
Dessert

CUISINE
Jewish

MEAL TYPE
Holiday Baking

COOK TIME
15–18 minutes

KID FRIENDLY
Yes

PROTEIN
Egg

TAGS
cookies, holiday, purim, baking, kid-friendly, soft-dough

SOURCE
Adjusted House Version

---

INGREDIENTS
• 2 sticks unsalted butter, very soft (room temperature)
• ¾ cup powdered sugar
• 1 large egg
• 1 large egg yolk
• 1 tsp vanilla extract
• 2¾ cups all-purpose flour
• ¼ tsp salt

OPTIONAL ADD-INS / SUBSTITUTIONS
• 1 tsp orange zest
• ½ tsp almond extract
• 1 tbsp milk if dough still feels dry
• Apricot jam, raspberry jam, poppy seed, Nutella, date, or halva fillings

---

INSTRUCTIONS

1. Cream
• Beat butter and powdered sugar until smooth and fluffy (2–3 minutes).

2. Add Wet Ingredients
• Add egg, egg yolk, and vanilla. Mix until fully incorporated.

3. Add Dry Ingredients
• Add flour and salt. Mix just until combined.
• Dough should feel soft but not sticky.
• If slightly dry, add 1 tbsp milk.

4. Chill
• Form into a disk, wrap, and refrigerate 30–45 minutes.

5. Roll
• Roll to ⅛-inch thickness on lightly floured surface.

6. Cut
• Cut into 3-inch circles.

7. Fill & Shape
• Add 1 tsp filling.
• Pinch tightly into a triangle.
• Press seams firmly to prevent opening.

8. Chill Again
• Chill shaped cookies 15 minutes before baking.

9. Bake
• Bake at 350°F for 15–18 minutes, until edges are lightly golden.

10. Cool
• Let cool fully before dusting with powdered sugar.

---

TASTE / TEXTURE NOTES
Soft, tender dough that rolls smoothly and seals easily without cracking.

WHEN WE LIKE TO MAKE THIS
Holiday baking with kids, Purim trays, or soft jam-filled cookies anytime.

---

INGREDIENT LIST FOR DATABASE USE
butter, powdered sugar, egg, egg yolk, flour, vanilla extract, salt, jam filling`,
  },
];

function main() {
  const recipes = SEEDS.map((seed) =>
    parseRecipe({
      rawText: seed.rawText,
      folderCategory: seed.category,
      fallbackName: seed.title,
      driveDocId: seed.driveDocId,
    }),
  );

  // Sort: most-recent / common categories first, then alphabetical
  recipes.sort((a, b) => a.name.localeCompare(b.name));

  const outPath = resolve(__dirname, "../data/recipes.json");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(recipes, null, 2) + "\n", "utf8");

  // Print a small summary
  const byCategory = recipes.reduce<Record<string, number>>((acc, r) => {
    acc[r.category] = (acc[r.category] || 0) + 1;
    return acc;
  }, {});
  console.log(`Wrote ${recipes.length} recipes to ${outPath}`);
  for (const [cat, count] of Object.entries(byCategory).sort()) {
    console.log(`  ${cat}: ${count}`);
  }
}

main();

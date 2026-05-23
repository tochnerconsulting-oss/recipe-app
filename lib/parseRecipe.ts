import { Ingredient, InstructionSection, Recipe } from "../types/recipe";
import { formatQuantity, parseQuantity } from "./fractions";
import { slugify } from "./slug";

const UNITS = new Set([
  "tsp",
  "tsps",
  "teaspoon",
  "teaspoons",
  "tbsp",
  "tbsps",
  "tablespoon",
  "tablespoons",
  "cup",
  "cups",
  "oz",
  "ounce",
  "ounces",
  "lb",
  "lbs",
  "pound",
  "pounds",
  "g",
  "gram",
  "grams",
  "kg",
  "kilogram",
  "kilograms",
  "ml",
  "milliliter",
  "milliliters",
  "l",
  "liter",
  "liters",
  "pinch",
  "pinches",
  "dash",
  "dashes",
  "clove",
  "cloves",
  "stick",
  "sticks",
  "can",
  "cans",
  "slice",
  "slices",
  "piece",
  "pieces",
  "bunch",
  "bunches",
  "head",
  "heads",
  "package",
  "packages",
  "pkg",
  "sprig",
  "sprigs",
]);

const NON_SCALABLE_KEYWORDS = [
  "to taste",
  "as needed",
  "for serving",
  "for garnish",
  "for cooking pan",
  "for dusting",
  "drizzle",
  "splash",
  "pinch",
  "for topping",
  "optional",
];

const NORMALIZE_KEY: Record<string, string> = {
  "RECIPE NAME": "recipeName",
  CATEGORY: "category",
  CUISINE: "cuisine",
  "MEAL TYPE": "mealType",
  "COOK TIME": "cookTime",
  "KID FRIENDLY": "kidFriendly",
  PROTEIN: "protein",
  TAGS: "tags",
  SOURCE: "source",
  INGREDIENTS: "ingredients",
  "OPTIONAL ADD-INS / SUBSTITUTIONS": "optionalAddIns",
  "OPTIONAL ADD-INS": "optionalAddIns",
  INSTRUCTIONS: "instructions",
  "TASTE / TEXTURE NOTES": "tasteTextureNotes",
  "TASTE/TEXTURE NOTES": "tasteTextureNotes",
  "WHEN WE LIKE TO MAKE THIS": "whenWeLikeToMakeThis",
  "INGREDIENT LIST FOR DATABASE USE": "databaseIngredientList",
  "INGREDIENT LIST (FOR DATABASE USE)": "databaseIngredientList",
  "CALORIES (APPROXIMATE)": "calories",
  CALORIES: "calories",
  "FILLINGS (CHOOSE YOUR FAVORITE)": "fillings",
  FILLINGS: "fillings",
};

const SECTION_HEADERS = new Set(Object.keys(NORMALIZE_KEY));

function cleanLine(line: string): string {
  return line
    .replace(/^\\---$/, "---") // escaped horizontal rules
    .replace(/^•\s*/, "• ") // normalize bullet spacing
    .replace(/^–\s*/, "– ") // normalize en-dash spacing
    .replace(/\\\./g, ".") // markdown-escaped periods (e.g., "1\\.")
    .replace(/\\_/g, "_") // markdown-escaped underscores
    .replace(/\\\*/g, "*") // markdown-escaped asterisks
    .trimEnd();
}

function isSectionHeader(line: string): boolean {
  const upper = line.trim().toUpperCase();
  if (!upper) return false;
  if (SECTION_HEADERS.has(upper)) return true;
  // Allow variants we collapse to a known header
  return Object.keys(NORMALIZE_KEY).some((k) => k === upper);
}

function isBullet(line: string): boolean {
  const t = line.trim();
  return t.startsWith("• ") || t.startsWith("- ") || t.startsWith("– ");
}

function stripBullet(line: string): string {
  return line.trim().replace(/^[•\-–]\s*/, "").trim();
}

function isNumberedStep(line: string): RegExpMatchArray | null {
  // Matches "1. Title" or "1) Title"
  return line.trim().match(/^(\d+)[.)]\s+(.+)$/);
}

type Sections = Record<string, string[]>;

function splitIntoSections(rawText: string): Sections {
  const lines = rawText.split(/\r?\n/).map(cleanLine);
  const sections: Sections = {};
  let current: string | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line === "---") continue;

    if (isSectionHeader(line)) {
      current = NORMALIZE_KEY[line.toUpperCase()];
      sections[current] = sections[current] || [];
      continue;
    }

    if (current) {
      sections[current].push(line);
    }
  }
  return sections;
}

function firstLine(arr: string[] | undefined): string {
  return arr && arr.length > 0 ? arr[0] : "";
}

function joinedText(arr: string[] | undefined): string {
  return arr ? arr.join(" ").trim() : "";
}

function parseListField(arr: string[] | undefined): string[] {
  if (!arr) return [];
  return arr
    .flatMap((line) => line.split(/[,;]/))
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseYieldFromName(name: string): { baseCount: number; yieldLabel: string } {
  // Patterns we recognize at end of name:
  //   "(12 Count)" → baseCount 12, yieldLabel "egg bites" (we can't know noun, use "servings")
  //   "(8 oz)" → baseCount 1, yieldLabel "8 oz batch"
  //   "(Standard)" "(Loaf)" → baseCount 1, yieldLabel the word
  const parenMatch = name.match(/\(([^)]+)\)\s*$/);
  if (!parenMatch) return { baseCount: 1, yieldLabel: "batch" };

  const inside = parenMatch[1].trim();
  const countMatch = inside.match(/^(\d+)\s+(.+)$/);
  if (countMatch) {
    const n = parseInt(countMatch[1], 10);
    const label = countMatch[2].trim();
    // "12 Count" → label "Count" is a count noun; replace with "servings"
    const friendlyLabel = /^count$/i.test(label) ? "servings" : label.toLowerCase();
    return { baseCount: n, yieldLabel: friendlyLabel };
  }
  // No count, just a descriptor like "(Standard)" or "(Loaf)"
  return { baseCount: 1, yieldLabel: inside.toLowerCase() };
}

function parseKidFriendly(text: string): boolean {
  return /^(yes|true)/i.test(text.trim());
}

function isProbablyNonScalable(rawText: string): boolean {
  const lower = rawText.toLowerCase();
  return NON_SCALABLE_KEYWORDS.some((kw) => lower.includes(kw));
}

function parseIngredientLine(raw: string): Ingredient {
  const text = raw.trim();
  // Pull off parenthetical notes, e.g., "½ cup milk (or half-and-half for richer bites)"
  let notes: string | undefined;
  let working = text;
  const parenMatch = working.match(/\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    notes = parenMatch[1].trim();
    working = working.slice(0, parenMatch.index).trim();
  }

  // Trailing ", cooked and finely chopped" → preparation note
  const commaIdx = working.indexOf(",");
  let prepNote: string | undefined;
  if (commaIdx >= 0) {
    prepNote = working.slice(commaIdx + 1).trim();
    working = working.slice(0, commaIdx).trim();
  }

  if (!working) {
    return {
      name: text,
      quantity: null,
      unit: null,
      displayText: text,
      scalable: false,
      notes,
    };
  }

  // Tokenize. Quantity may be: number, unicode fraction, mixed number ("1 ½", "1 1/2"), range "25–30", plain fraction "1/2"
  const tokens = working.split(/\s+/);

  // Greedy quantity parse: collect up to 2 tokens for mixed number
  let qtyTokens: string[] = [];
  let consumeCount = 0;

  // Try 2-token mixed: "1 ½" or "1 1/2"
  if (tokens.length >= 2) {
    const two = `${tokens[0]} ${tokens[1]}`;
    if (parseQuantity(two) !== null && /\d/.test(tokens[0]) && /[¼½¾⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]|\//.test(tokens[1])) {
      qtyTokens = [tokens[0], tokens[1]];
      consumeCount = 2;
    }
  }

  // Otherwise try 1-token: "½", "10", "1/2", "25–30"
  if (consumeCount === 0 && tokens.length >= 1 && parseQuantity(tokens[0]) !== null) {
    qtyTokens = [tokens[0]];
    consumeCount = 1;
  }

  let quantity: number | null = null;
  if (qtyTokens.length > 0) {
    quantity = parseQuantity(qtyTokens.join(" "));
  }

  const remainder = tokens.slice(consumeCount);

  // Detect unit (next single token, normalized)
  let unit: string | null = null;
  if (remainder.length > 0 && quantity !== null) {
    const candidate = remainder[0].toLowerCase().replace(/\.$/, "");
    if (UNITS.has(candidate)) {
      unit = candidate;
      remainder.shift();
    }
  }

  // Skip a size word like "large" (e.g., "10 large eggs") — keep it in displayText below
  // We don't strip it from the name so display reads naturally

  const name = remainder.join(" ").trim() || working;

  const allNotes = [prepNote, notes].filter(Boolean).join("; ") || undefined;

  const scalable = quantity !== null && !isProbablyNonScalable(text);

  return {
    name,
    quantity,
    unit,
    displayText: buildDisplayText(quantity, unit, name, allNotes, qtyTokens.join(" ")),
    scalable,
    notes: allNotes,
  };
}

function buildDisplayText(
  quantity: number | null,
  unit: string | null,
  name: string,
  notes: string | undefined,
  _originalQtyTokens: string,
): string {
  const parts: string[] = [];
  if (quantity !== null) parts.push(formatQuantity(quantity));
  if (unit) parts.push(unit);
  if (name) parts.push(name);
  let line = parts.join(" ").trim();
  if (notes) line = `${line} (${notes})`;
  return line;
}

function parseIngredients(lines: string[] | undefined): {
  ingredients: Ingredient[];
} {
  if (!lines) return { ingredients: [] };
  const ingredients: Ingredient[] = [];
  let currentGroup: string | undefined;

  for (const line of lines) {
    if (!line) continue;
    if (isBullet(line)) {
      const text = stripBullet(line);
      const ing = parseIngredientLine(text);
      if (currentGroup) ing.groupLabel = currentGroup;
      ingredients.push(ing);
    } else {
      // Group header like "Chicken" or "Sauce / Slurry Mix"
      currentGroup = line;
    }
  }
  return { ingredients };
}

function parseOptionalAddIns(lines: string[] | undefined): string[] {
  if (!lines) return [];
  return lines.filter(isBullet).map(stripBullet);
}

function parseInstructions(lines: string[] | undefined): InstructionSection[] {
  if (!lines) return [];
  const sections: InstructionSection[] = [];
  let current: InstructionSection | null = null;

  for (const line of lines) {
    const m = isNumberedStep(line);
    if (m) {
      if (current) sections.push(current);
      current = { title: m[2].trim(), steps: [] };
      continue;
    }
    if (isBullet(line)) {
      if (!current) current = { title: "Steps", steps: [] };
      current.steps.push(stripBullet(line));
    } else if (current) {
      // Continuation/non-bulleted line — treat as a step
      current.steps.push(line);
    }
  }
  if (current) sections.push(current);
  return sections;
}

export type ParseInput = {
  rawText: string;
  /** Folder/category the file was found in. Falls back to inferred CATEGORY field. */
  folderCategory?: string;
  /** Filename without extension, used as a fallback recipe name. */
  fallbackName?: string;
  /** Google Drive doc ID, optional. */
  driveDocId?: string;
};

export function parseRecipe(input: ParseInput): Recipe {
  const sections = splitIntoSections(input.rawText);

  const name = firstLine(sections.recipeName) || input.fallbackName || "Untitled Recipe";
  const { baseCount, yieldLabel } = parseYieldFromName(name);

  // Folder name is the canonical bucket for filtering; doc's CATEGORY field is
  // often "Breakfast / Brunch" or similar — useful as display tags but messy for
  // filter buckets.
  const category =
    input.folderCategory || firstLine(sections.category) || "Uncategorized";
  const cuisine = firstLine(sections.cuisine) || "—";
  const mealType = firstLine(sections.mealType) || "—";
  const cookTime = firstLine(sections.cookTime) || "—";
  const kidFriendly = parseKidFriendly(firstLine(sections.kidFriendly));
  const protein = parseListField(sections.protein);
  const tags = parseListField(sections.tags);
  const source = sections.source ? joinedText(sections.source) : undefined;

  const { ingredients } = parseIngredients(sections.ingredients);
  const optionalAddIns = parseOptionalAddIns(sections.optionalAddIns);
  const instructions = parseInstructions(sections.instructions);
  const tasteTextureNotes = joinedText(sections.tasteTextureNotes);
  const whenWeLikeToMakeThis = joinedText(sections.whenWeLikeToMakeThis);
  const databaseIngredientList = parseListField(sections.databaseIngredientList);

  const slug = slugify(name);

  return {
    id: input.driveDocId || slug,
    slug,
    name,
    yieldLabel,
    baseCount,
    category,
    cuisine,
    mealType,
    cookTime,
    kidFriendly,
    protein,
    tags,
    source,
    ingredients,
    optionalAddIns,
    instructions,
    tasteTextureNotes,
    whenWeLikeToMakeThis,
    databaseIngredientList,
    driveDocId: input.driveDocId,
  };
}

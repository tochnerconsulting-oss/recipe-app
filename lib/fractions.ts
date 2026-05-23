const UNICODE_FRACTIONS: Record<string, number> = {
  "¼": 0.25,
  "½": 0.5,
  "¾": 0.75,
  "⅐": 1 / 7,
  "⅑": 1 / 9,
  "⅒": 0.1,
  "⅓": 1 / 3,
  "⅔": 2 / 3,
  "⅕": 0.2,
  "⅖": 0.4,
  "⅗": 0.6,
  "⅘": 0.8,
  "⅙": 1 / 6,
  "⅚": 5 / 6,
  "⅛": 0.125,
  "⅜": 0.375,
  "⅝": 0.625,
  "⅞": 0.875,
};

const FRACTION_TO_UNICODE: Array<[number, string]> = [
  [0.125, "⅛"],
  [0.25, "¼"],
  [1 / 3, "⅓"],
  [0.375, "⅜"],
  [0.5, "½"],
  [0.625, "⅝"],
  [2 / 3, "⅔"],
  [0.75, "¾"],
  [0.875, "⅞"],
];

export function parseQuantity(text: string): number | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  let value = 0;
  let consumed = false;

  // Mixed number like "1 ½" or "1½" or "1 1/2"
  const mixedMatch = trimmed.match(
    /^(\d+)\s*([¼½¾⅐⅑⅒⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])$/,
  );
  if (mixedMatch) {
    return parseInt(mixedMatch[1], 10) + UNICODE_FRACTIONS[mixedMatch[2]];
  }

  const mixedFracMatch = trimmed.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedFracMatch) {
    return (
      parseInt(mixedFracMatch[1], 10) +
      parseInt(mixedFracMatch[2], 10) / parseInt(mixedFracMatch[3], 10)
    );
  }

  // Plain fraction like "1/2"
  const fracMatch = trimmed.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (fracMatch) {
    return parseInt(fracMatch[1], 10) / parseInt(fracMatch[2], 10);
  }

  // Single unicode fraction
  if (UNICODE_FRACTIONS[trimmed] !== undefined) {
    return UNICODE_FRACTIONS[trimmed];
  }

  // Plain decimal/int
  const numMatch = trimmed.match(/^(\d+(?:\.\d+)?)$/);
  if (numMatch) {
    return parseFloat(numMatch[1]);
  }

  // Range like "25–30" → use lower end
  const rangeMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)$/);
  if (rangeMatch) {
    return parseFloat(rangeMatch[1]);
  }

  void value;
  void consumed;
  return null;
}

export function formatQuantity(qty: number): string {
  if (!Number.isFinite(qty) || qty <= 0) return "";

  const whole = Math.floor(qty);
  const remainder = qty - whole;

  // Distance to nearest unicode fraction
  let bestSym = "";
  let bestFracDelta = Infinity;
  for (const [val, sym] of FRACTION_TO_UNICODE) {
    const delta = Math.abs(remainder - val);
    if (delta < bestFracDelta) {
      bestFracDelta = delta;
      bestSym = sym;
    }
  }

  // Distance to nearest integer (0 = round down, 1 = round up)
  const deltaDown = remainder;
  const deltaUp = 1 - remainder;
  const bestIntDelta = Math.min(deltaDown, deltaUp);

  // Snap to whichever is closer — integer or nearest fraction
  if (bestIntDelta <= bestFracDelta) {
    return deltaUp < deltaDown ? String(whole + 1) : String(whole);
  }

  if (whole === 0) return bestSym;
  return `${whole}${bestSym}`;
}

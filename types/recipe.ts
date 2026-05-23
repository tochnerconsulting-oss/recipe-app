export type Ingredient = {
  name: string;
  quantity: number | null;
  unit: string | null;
  displayText: string;
  scalable: boolean;
  notes?: string;
  groupLabel?: string;
};

export type InstructionSection = {
  title: string;
  steps: string[];
};

export type Recipe = {
  id: string;
  slug: string;
  name: string;
  yieldLabel: string;
  baseCount: number;

  category: string;
  cuisine: string;
  mealType: string;
  cookTime: string;
  kidFriendly: boolean;
  protein: string[];
  tags: string[];
  source?: string;

  ingredients: Ingredient[];
  optionalAddIns: string[];
  instructions: InstructionSection[];

  tasteTextureNotes: string;
  whenWeLikeToMakeThis: string;

  databaseIngredientList: string[];

  driveDocId?: string;
};

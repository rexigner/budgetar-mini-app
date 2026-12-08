export interface DietFilter {
  id: string;
  label: string;
  excludeTags: string[];
  includeTags: string[];
  maxCalories?: number;
}

export const DIET_FILTERS: DietFilter[] = [
  { id: "v", label: "Вегетарианское", excludeTags: ["m", "f", "p"], includeTags: [], maxCalories: undefined },
  { id: "np", label: "Без свинины", excludeTags: ["p"], includeTags: [], maxCalories: undefined },
  { id: "nf", label: "Без рыбы", excludeTags: ["f"], includeTags: [], maxCalories: undefined },
  { id: "nd", label: "Без молочного", excludeTags: ["d"], includeTags: [], maxCalories: undefined },
  { id: "ne", label: "Без яиц", excludeTags: ["e"], includeTags: [], maxCalories: undefined },
  { id: "ng", label: "Без глютена", excludeTags: ["g"], includeTags: [], maxCalories: undefined },
  { id: "med", label: "Средиземноморский стиль", excludeTags: [], includeTags: ["M"], maxCalories: undefined },
  { id: "dash", label: "Больше овощей, меньше соли", excludeTags: [], includeTags: ["H"], maxCalories: undefined },
  { id: "lt", label: "До 500 ккал на порцию", excludeTags: [], includeTags: [], maxCalories: 500 },
];

export const MEAL_TYPES = [
  { id: "breakfast", label: "Завтрак", emoji: "🌅" },
  { id: "lunch", label: "Обед", emoji: "☀️" },
  { id: "dinner", label: "Ужин", emoji: "🌙" },
];
import type { Recipe } from "./data/recipes";

export type Country = "BY" | "RU";

export interface AppState {
  version: number;
  country: Country;
  budget: number; // total budget
  perMealBudget: number | null; // optional per-meal budget
  people: number;
  days: number;
  diet: Record<string, boolean>;
  have: Record<string, boolean>; // productId -> has at home
  plan: string[]; // recipe IDs per day
  prices: Record<Country, Record<string, number>>; // custom prices
  pinnedRecipes: Record<number, string>; // day index -> recipe ID
  favorites: string[]; // recipe IDs
  lastUpdated: string;
}

export interface MealPlanDay {
  dayIndex: number;
  mealType: "breakfast" | "lunch" | "dinner";
  recipe: Recipe;
  cost: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface ShoppingItem {
  productId: string;
  name: string;
  unit: string;
  quantity: number; // in base units (kg, l, or count)
  quantityDisplay: string;
  cost: number;
  category: number;
  isEstimated: boolean;
  haveAtHome: boolean;
}

export interface NutritionTotals {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface AlgorithmResult {
  plan: MealPlanDay[];
  totalCost: number;
  totalBudget: number;
  remaining: number;
  overBudget: boolean;
  shoppingList: ShoppingItem[];
  nutritionPerDay: NutritionTotals[];
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  allows_write_to_pm?: boolean;
}

export interface WebAppInitData {
  query_id?: string;
  user?: TelegramUser;
  receiver?: TelegramUser;
  chat?: {
    id: number;
    type: string;
    title?: string;
  };
  chat_type?: string;
  chat_instance?: string;
  start_param?: string;
  can_send_after?: number;
  auth_date: number;
  hash: string;
}
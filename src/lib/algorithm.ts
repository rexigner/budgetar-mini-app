import { PRODUCTS } from "../data/products";
import { RECIPES } from "../data/recipes";
import { DIET_FILTERS } from "../data/dietFilters";
import type {
  AppState,
  MealPlanDay,
  ShoppingItem,
  NutritionTotals,
  AlgorithmResult,
} from "../types";

export function getProductPrice(
  productId: string,
  country: string,
  customPrices: AppState["prices"]
): number {
  const custom = customPrices[country as keyof typeof customPrices]?.[productId];
  if (custom != null) return custom;
  const product = PRODUCTS[productId];
  if (!product) return 0;
  return country === "BY" ? product.priceBY : product.priceRU;
}

export function isProductRealPrice(
  productId: string,
  country: string,
  customPrices: AppState["prices"]
): boolean {
  const custom = customPrices[country as keyof typeof customPrices]?.[productId];
  if (custom != null) return true;
  const product = PRODUCTS[productId];
  if (!product) return false;
  return !product.isEstimated;
}

export function formatMoney(value: number, country: string): string {
  if (country === "BY") {
    return value.toFixed(2).replace(".", ",") + " BYN";
  }
  return Math.round(value).toLocaleString("ru-RU") + " ₽";
}

export function buyQuantity(productId: string, neededGrams: number): number {
  const product = PRODUCTS[productId];
  if (!product) return neededGrams;
  if (product.unit === "шт") {
    return Math.ceil(neededGrams - 1e-9);
  }
  return Math.ceil(neededGrams / 100 - 1e-9) * 100;
}

export function formatQty(productId: string, quantity: number): string {
  const product = PRODUCTS[productId];
  if (!product) return quantity.toString();
  if (product.unit === "шт") return `${quantity} шт`;
  if (quantity >= 1000) {
    return `${(quantity / 1000).toFixed(1).replace(".", ",")} ${product.unit}`;
  }
  const displayUnit = product.unit === "кг" ? "г" : "мл";
  return `${quantity} ${displayUnit}`;
}

export function calculateRecipeCost(
  recipe: { ingredients: Record<string, number> },
  people: number,
  country: string,
  customPrices: AppState["prices"],
  haveAtHome: Record<string, boolean>
): { cost: number; ingredients: { id: string; qty: number; cost: number }[] } {
  let totalCost = 0;
  const ingredients: { id: string; qty: number; cost: number }[] = [];

  for (const [productId, gramsPerPerson] of Object.entries(recipe.ingredients)) {
    const totalGrams = gramsPerPerson * people;
    const product = PRODUCTS[productId];
    if (!product) continue;

    const boughtQty = buyQuantity(productId, totalGrams);
    const unitPrice = getProductPrice(productId, country, customPrices);
    const unitKgOrL = product.unit === "шт" ? boughtQty : boughtQty / 1000;
    const cost = unitKgOrL * unitPrice;

    if (!haveAtHome[productId]) {
      totalCost += cost;
    }

    ingredients.push({ id: productId, qty: boughtQty, cost });
  }

  return { cost: totalCost, ingredients };
}

export function calculateRecipeNutrition(
  recipe: { ingredients: Record<string, number> },
  people: number
): NutritionTotals {
  let calories = 0;
  let protein = 0;
  let fat = 0;
  let carbs = 0;

  for (const [productId, gramsPerPerson] of Object.entries(recipe.ingredients)) {
    const product = PRODUCTS[productId];
    if (!product) continue;
    const factor = (gramsPerPerson * people) / 100;
    calories += product.caloriesPer100g * factor;
    protein += product.protein * factor;
    fat += product.fat * factor;
    carbs += product.carbs * factor;
  }

  return { calories, protein, fat, carbs };
}

export function isRecipeAllowed(
  recipe: { tags: string[]; ingredients: Record<string, number> },
  diet: Record<string, boolean>
): boolean {
  const activeFilters = DIET_FILTERS.filter((f) => diet[f.id]);

  for (const filter of activeFilters) {
    for (const tag of filter.excludeTags) {
      if (recipe.tags.includes(tag)) return false;
    }
    if (filter.includeTags.length > 0) {
      const hasInclude = filter.includeTags.some((t) => recipe.tags.includes(t));
      if (!hasInclude) return false;
    }
    if (filter.maxCalories != null) {
      const nutrition = calculateRecipeNutrition(recipe as { ingredients: Record<string, number> }, 1);
      if (nutrition.calories > filter.maxCalories) return false;
    }
  }

  return true;
}

export function shuffle<T>(array: T[]): T[] {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generateMealPlan(state: AppState): AlgorithmResult {
  const { country, budget, people, days, diet, have, plan: existingPlan, pinnedRecipes } = state;

  const allRecipes = RECIPES.filter((r) => isRecipeAllowed(r, diet));

  if (allRecipes.length === 0) {
    return {
      plan: [],
      totalCost: 0,
      totalBudget: budget,
      remaining: budget,
      overBudget: false,
      shoppingList: [],
      nutritionPerDay: [],
    };
  }

  let bestPlan: string[] = [];
  let bestCost = Infinity;
  let bestUnder: { plan: string[]; cost: number } | null = null;

  const useExisting =
    existingPlan &&
    existingPlan.length === days &&
    existingPlan.every((id) => RECIPES.find((r) => r.id === id));

  const iterations = 400;

  if (!useExisting) {
    for (let t = 0; t < iterations; t++) {
      let candidate: string[] = [];

      for (let day = 0; day < days; day++) {
        const pinned = pinnedRecipes[day];
        if (pinned && allRecipes.some((r) => r.id === pinned)) {
          candidate[day] = pinned;
        } else {
          candidate[day] = allRecipes[Math.floor(Math.random() * allRecipes.length)].id;
        }
      }

      for (let day = 0; day < days; day++) {
        if (!candidate[day]) {
          candidate[day] = allRecipes[Math.floor(Math.random() * allRecipes.length)].id;
        }
      }

      const totalCost = calculatePlanCost(candidate, people, country, state.prices, have);

      if (totalCost <= budget && (!bestUnder || totalCost > bestUnder.cost)) {
        bestUnder = { plan: candidate, cost: totalCost };
      }
      if (totalCost < bestCost) {
        bestCost = totalCost;
        bestPlan = candidate;
      }
    }
    if (bestUnder) {
      bestPlan = bestUnder.plan;
    }
  } else {
    bestPlan = existingPlan;
  }

  const mealTypes = ["breakfast", "lunch", "dinner"] as const;
  const planDays: MealPlanDay[] = [];

  for (let day = 0; day < days; day++) {
    const recipeId = bestPlan[day] || allRecipes[0];
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) continue;

    const mealType = mealTypes[day % 3];
    const { cost } = calculateRecipeCost(recipe, people, country, state.prices, have);
    const nutrition = calculateRecipeNutrition(recipe, people);

    planDays.push({
      dayIndex: day,
      mealType,
      recipe,
      cost,
      calories: nutrition.calories,
      protein: nutrition.protein,
      fat: nutrition.fat,
      carbs: nutrition.carbs,
    });
  }

  const totalCost = planDays.reduce((sum, d) => sum + d.cost, 0);
  const remaining = budget - totalCost;
  const overBudget = totalCost > budget;

  const ingredientNeeds: Record<string, number> = {};
  planDays.forEach((day: MealPlanDay) => {
    for (const [productId, gramsPerPerson] of Object.entries(day.recipe.ingredients as Record<string, number>)) {
      const total = gramsPerPerson * people;
      ingredientNeeds[productId] = (ingredientNeeds[productId] || 0) + total;
    }
  });

  const shoppingList: ShoppingItem[] = [];
  for (const [productId, totalGrams] of Object.entries(ingredientNeeds)) {
    if (have[productId]) continue;
    const product = PRODUCTS[productId];
    if (!product) continue;

    const boughtQty = buyQuantity(productId, totalGrams);
    const unitPrice = getProductPrice(productId, country, state.prices);
    const unitKgOrL = product.unit === "шт" ? boughtQty : boughtQty / 1000;
    const cost = unitKgOrL * unitPrice;

    shoppingList.push({
      productId,
      name: product.name,
      unit: product.unit,
      quantity: boughtQty,
      quantityDisplay: formatQty(productId, boughtQty),
      cost,
      category: product.category,
      isEstimated: product.isEstimated,
      haveAtHome: false,
    });
  }

  shoppingList.sort((a, b) => a.category - b.category || a.name.localeCompare(b.name));

  const nutritionPerDay = planDays.map((d) => ({
    calories: d.calories,
    protein: d.protein,
    fat: d.fat,
    carbs: d.carbs,
  }));

  return {
    plan: planDays,
    totalCost,
    totalBudget: budget,
    remaining,
    overBudget,
    shoppingList,
    nutritionPerDay,
  };
}

function calculatePlanCost(
  recipeIds: string[],
  people: number,
  country: string,
  prices: AppState["prices"],
  have: Record<string, boolean>
): number {
  let total = 0;
  for (const id of recipeIds) {
    const recipe = RECIPES.find((r) => r.id === id);
    if (!recipe) continue;
    const { cost } = calculateRecipeCost(recipe, people, country, prices, have);
    total += cost;
  }
  return total;
}
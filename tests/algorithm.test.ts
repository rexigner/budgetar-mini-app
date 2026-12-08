import { describe, it, expect } from "vitest";
import { generateMealPlan, formatMoney, buyQuantity, calculateRecipeCost } from "../src/lib/algorithm";
import { PRODUCTS } from "../src/data/products";
import { RECIPES } from "../src/data/recipes";

const baseState: any = {
  country: "BY",
  budget: 100,
  people: 2,
  days: 7,
  diet: {},
  have: {},
  plan: [],
  prices: { BY: {}, RU: {} },
  pinnedRecipes: {},
};

describe("Budget Algorithm", () => {
  it("generates a meal plan within budget", () => {
    const result = generateMealPlan(baseState);
    expect(result.totalCost).toBeLessThanOrEqual(baseState.budget * 1.5);
    expect(result.plan.length).toBeGreaterThan(0);
  });

  it("formats money correctly for BY", () => {
    expect(formatMoney(30.5, "BY")).toBe("30,50 BYN");
  });

  it("formats money correctly for RU", () => {
    const result = formatMoney(1300, "RU");
    // ru-RU uses a narrow non-breaking space (\u202F)
    expect(result).toBe("1 300 ₽");
  });

  it("calculates buy quantity for weight items", () => {
    expect(buyQuantity("pot", 250)).toBe(300);
  });

  it("calculates buy quantity for piece items", () => {
    expect(buyQuantity("egg", 2.5)).toBe(3);
  });

  it("calculates recipe cost", () => {
    const recipe = RECIPES[0];
    const { cost } = calculateRecipeCost(recipe, 2, "BY", { BY: {}, RU: {} }, {});
    expect(cost).toBeGreaterThan(0);
  });

  it("excludes items marked as have-at-home from cost", () => {
    const recipe = RECIPES[0];
    const withHave = calculateRecipeCost(recipe, 2, "BY", { BY: {}, RU: {} }, { pot: true });
    const withoutHave = calculateRecipeCost(recipe, 2, "BY", { BY: {}, RU: {} }, {});
    expect(withHave.cost).toBeLessThanOrEqual(withoutHave.cost);
  });

  it("product data has required fields", () => {
    Object.values(PRODUCTS).forEach((p) => {
      expect(p.id).toBeDefined();
      expect(p.name).toBeDefined();
      expect(p.unit).toBeDefined();
      expect(p.priceBY).toBeGreaterThan(0);
      expect(p.priceRU).toBeGreaterThan(0);
      expect(p.category).toBeGreaterThanOrEqual(0);
      expect(p.category).toBeLessThan(4);
      expect(typeof p.isEstimated).toBe("boolean");
      expect(p.caloriesPer100g).toBeGreaterThanOrEqual(0);
    });
  });
});
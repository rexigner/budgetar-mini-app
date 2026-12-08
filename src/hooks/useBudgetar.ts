import { useState, useCallback, useEffect } from "react";
import { generateMealPlan } from "../lib/algorithm";
import { loadState, saveState } from "../lib/storage";
import type { AppState } from "../types";
import { RECIPES } from "../data/recipes";
import { DIET_FILTERS } from "../data/dietFilters";

export function useBudgetar() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Load saved state on init and auto-generate plan for first-time users
  useEffect(() => {
    const saved = loadState();
    setState(saved);
    if (saved.plan.length > 0) {
      computePlan(saved);
    } else {
      // Auto-generate plan on first launch so users see content immediately
      computePlan(saved);
    }
  }, []);

  const updateState = useCallback((partial: Partial<AppState> | ((prev: AppState) => Partial<AppState>)) => {
    setState((prev) => {
      const next = typeof partial === "function" ? { ...prev, ...partial(prev) } : { ...prev, ...partial };
      saveState(next);
      return next;
    });
  }, []);

  const setCountry = useCallback((country: "BY" | "RU") => {
    updateState({ country, budget: country === "BY" ? 30 : 1300 });
  }, [updateState]);

  const setBudget = useCallback((budget: number) => {
    updateState({ budget });
  }, [updateState]);

  const setPerMealBudget = useCallback((val: number | null) => {
    updateState({ perMealBudget: val });
  }, [updateState]);

  const setPeople = useCallback((people: number) => {
    updateState({ people });
  }, [updateState]);

  const setDays = useCallback((days: number) => {
    updateState({ days });
  }, [updateState]);

  const toggleDiet = useCallback((dietId: string) => {
    updateState((prev) => ({
      diet: { ...prev.diet, [dietId]: !prev.diet[dietId] },
    }));
  }, [updateState]);

  const toggleHave = useCallback((productId: string) => {
    updateState((prev) => ({
      have: { ...prev.have, [productId]: !prev.have[productId] },
    }));
  }, [updateState]);

  const toggleFavorite = useCallback((recipeId: string) => {
    updateState((prev) => ({
      favorites: prev.favorites.includes(recipeId)
        ? prev.favorites.filter((id: string) => id !== recipeId)
        : [...prev.favorites, recipeId],
    }));
  }, [updateState]);

  const pinRecipe = useCallback((dayIndex: number, recipeId: string | null) => {
    updateState((prev) => ({
      pinnedRecipes: recipeId
        ? { ...prev.pinnedRecipes, [dayIndex]: recipeId }
        : Object.fromEntries(
            Object.entries(prev.pinnedRecipes).filter(
              ([k]) => parseInt(k) !== dayIndex
            )
          ),
    }));
  }, [updateState]);

  const updatePrice = useCallback((country: "BY" | "RU", productId: string, price: number) => {
    updateState((prev) => ({
      prices: {
        ...prev.prices,
        [country]: { ...prev.prices[country], [productId]: price },
      },
    }));
  }, [updateState]);

  const computePlan = useCallback((s: AppState = state) => {
    setLoading(true);
    setTimeout(() => {
      const res = generateMealPlan(s);
      setResult(res);
      setLoading(false);
    }, 0);
  }, [state]);

  const regenerate = useCallback(() => {
    // Clear plan to force regeneration
    setState((prev) => {
      const next = { ...prev, plan: [] };
      saveState(next);
      return next;
    });
    setTimeout(() => {
      const res = generateMealPlan(state);
      setResult(res);
    }, 0);
  }, [state]);

  const swapMeal = useCallback((dayIndex: number) => {
    setState((prev) => {
      const allRecipes = RECIPES.filter((r) =>
        Object.entries(DIET_FILTERS).every(([id, filter]) => {
          if (!prev.diet[id]) return true;
          const f = filter as any;
          return !r.tags.includes(f.excludeTags[0]);
        })
      );
      const current = prev.plan[dayIndex];
      const available = allRecipes.filter((r) => r.id !== current && !prev.plan.includes(r.id));
      if (available.length === 0) return prev;
      const newRecipe = available[Math.floor(Math.random() * available.length)];
      const next = { ...prev };
      next.plan = [...prev.plan];
      next.plan[dayIndex] = newRecipe.id;
      saveState(next);
      return next;
    });
    setTimeout(() => {
      const res = generateMealPlan(state);
      setResult(res);
    }, 0);
  }, [state]);

  const isFavorite = useCallback((recipeId: string) => {
    return state.favorites.includes(recipeId);
  }, [state.favorites]);

  return {
    state,
    result,
    loading,
    updateState,
    setCountry,
    setBudget,
    setPerMealBudget,
    setPeople,
    setDays,
    toggleDiet,
    toggleHave,
    toggleFavorite,
    pinRecipe,
    updatePrice,
    computePlan,
    regenerate,
    swapMeal,
    isFavorite,
  };
}
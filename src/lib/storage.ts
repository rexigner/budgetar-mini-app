import type { AppState } from "../types";

const STORAGE_KEY = "budzh2";
const DEFAULT_STATE: AppState = {
  version: 2,
  country: "BY",
  budget: 30,
  perMealBudget: null,
  people: 2,
  days: 7,
  diet: {},
  have: {},
  plan: [],
  prices: { BY: {}, RU: {} },
  pinnedRecipes: {},
  favorites: [],
  lastUpdated: new Date().toISOString(),
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state: AppState): void {
  try {
    const next = { ...state, lastUpdated: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Silently fail if localStorage unavailable
  }
}

export function exportState(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importState(json: string): AppState | null {
  try {
    const parsed = JSON.parse(json);
    const state: AppState = {
      ...DEFAULT_STATE,
      ...parsed,
    };
    saveState(state);
    return state;
  } catch {
    return null;
  }
}

export function resetToDefaults(): AppState {
  saveState({ ...DEFAULT_STATE });
  return { ...DEFAULT_STATE };
}
import { useBudgetar } from "../hooks/useBudgetar";
import { formatMoney } from "../lib/algorithm";
import type { MealPlanDay } from "../types";
import { Plus } from "lucide-react";

export function MealPlan() {
  const {
    state,
    result,
    computePlan,
    regenerate,
    swapMeal,
    isFavorite,
    toggleFavorite,
    pinRecipe,
  } = useBudgetar();

  if (!result || result.plan.length === 0) {
    return (
      <section className="card">
        <div className="flex flex-col items-center justify-center py-8">
          <Plus className="w-8 h-8 text-muted mb-2" />
          <p className="text-muted">Меню ещё не составлено</p>
          <button
            onClick={() => computePlan()}
            className="mt-4 btn bg-green-600 text-white"
          >
            Составить меню
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Меню на неделю</h2>
        <button
          onClick={() => regenerate()}
          className="text-xs text-muted underline hover:text-green-600"
        >
          Составить заново
        </button>
      </div>

      <div className="tag">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-muted">Стоимость списка покупок</p>
            <span className={`text-2xl font-bold ${result.overBudget ? "text-red-500" : ""}`}>
              {formatMoney(result.totalCost, state.country)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  result.overBudget ? "bg-red-500" : "bg-green-600"
                }`}
                style={{
                  width: Math.min(100, (result.totalCost / result.totalBudget) * 100),
                }}
              ></div>
            </div>
            <span className="text-sm font-medium">
              {result.overBudget
                ? `Превышает на ${formatMoney(Math.abs(result.remaining), state.country)}`
                : `Остаётся ${formatMoney(result.remaining, state.country)}`}
            </span>
          </div>
        </div>
      </div>

      <div className="plan space-y-3">
        {result.plan.map((day: MealPlanDay) => {
          const recipe = day.recipe;
          const isFav = isFavorite(recipe.id);
          return (
            <article
              key={day.dayIndex}
              className="card day flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3"
            >
              <div className="flex flex-col sm:flex-row items-start gap-2 w-full sm:w-auto">
                <span className="text-xs text-muted">День {day.dayIndex + 1}</span>
                <span className={`text-xs font-bold capitalize ${getMealTypeColor(day.mealType)}`}>
                  {day.mealType}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-lg">{recipe.title}</h3>
                <p className="text-sm text-muted">
                  ~{Math.round(day.calories)} ккал •
                  {formatMoney(day.cost, state.country)} •
                  {recipe.cookTimeMinutes} мин
                </p>
                <p className="text-sm text-muted mt-1">{recipe.instructions}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => swapMeal(day.dayIndex)}
                  className="btn alt text-xs"
                >
                  Заменить
                </button>
                <button
                  onClick={() => toggleFavorite(recipe.id)}
                  className={`p-2 rounded transition-colors ${
                    isFav ? "text-yellow-500" : "text-muted hover:text-green-600"
                  }`}
                >
                  {isFav ? "★" : "☆"}
                </button>
                <button
                  onClick={() => pinRecipe(day.dayIndex, recipe.id)}
                  className="p-2 rounded text-muted hover:text-green-600"
                >
                  📌
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="nutrition-grid grid grid-cols-2 gap-4 mt-4 pt-4 border-t">
        <div>
          <p className="text-xs text-muted">Белки (в день)</p>
          <p className="font-bold">
            {Math.round(
              result.nutritionPerDay.reduce(
                (sum: number, d: { protein: number }) => sum + d.protein,
                0
              ) / result.nutritionPerDay.length
            )} г
          </p>
        </div>
        <div>
          <p className="text-xs text-muted">Жиры (в день)</p>
          <p className="font-bold">
            {Math.round(
              result.nutritionPerDay.reduce(
                (sum: number, d: { fat: number }) => sum + d.fat,
                0
              ) / result.nutritionPerDay.length
            )} г
          </p>
        </div>
        <div>
          <p className="text-xs text-muted">Углеводы (в день)</p>
          <p className="font-bold">
            {Math.round(
              result.nutritionPerDay.reduce(
                (sum: number, d: { carbs: number }) => sum + d.carbs,
                0
              ) / result.nutritionPerDay.length
            )} г
          </p>
        </div>
        <div>
          <p className="text-xs text-muted">Калории (в день)</p>
          <p className="font-bold">
            {Math.round(
              result.nutritionPerDay.reduce(
                (sum: number, d: { calories: number }) => sum + d.calories,
                0
              ) / result.nutritionPerDay.length
            )} ккал
          </p>
        </div>
      </div>
    </section>
  );
}

function getMealTypeColor(type: string): string {
  switch (type) {
    case "breakfast":
      return "text-orange-500";
    case "lunch":
      return "text-green-500";
    case "dinner":
      return "text-purple-500";
    default:
      return "text-muted";
  }
}
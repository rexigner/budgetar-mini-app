import { useEffect } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Settings } from "./components/Settings";
import { MealPlan } from "./components/MealPlan";
import { ShoppingList } from "./components/ShoppingList";
import { PriceEditor } from "./components/PriceEditor";
import { useBudgetar } from "./hooks/useBudgetar";
import { useTelegram } from "./hooks/useTelegram";

export default function App() {
  const { state, computePlan, result, loading } = useBudgetar();
  const { webApp, isReady, isWebApp, error, showMainButton } = useTelegram();

  console.log("[Budgetar] App render:", {
    isReady,
    isWebApp,
    error,
    loading,
    hasResult: !!result,
  });

  useEffect(() => {
    console.log("[Budgetar] Telegram WebApp initialized:", {
      isWebApp,
      user: webApp?.initDataUnsafe?.user ?? null,
    });

    if (webApp) {
      const unsubscribe = showMainButton("Сохранить в Telegram", () => {
        if (result) {
          const text = buildShareText(result, state);
          webApp.sendData(text);
        }
      });
      return () => unsubscribe?.();
    }
  }, [webApp, showMainButton, result, state]);

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
        <div className="card max-w-md text-center">
          <h2 className="text-lg font-bold text-red-600">Ошибка запуска</h2>
          <p className="text-sm text-muted mt-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 btn bg-green-600 text-white"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-bg min-h-[100dvh]">
        <main className="max-w-xl mx-auto p-4 pb-24 grid gap-4">
          <header>
            <h1 className="text-2xl font-bold tracking-tight">Бюджетарь</h1>
            <p className="text-sm text-muted">
              Меню на неделю и список покупок в вашем бюджете
            </p>
          </header>

          <Settings />

          {loading ? (
            <div className="text-center py-4 text-muted">Генерация меню…</div>
          ) : (
            <>
              <MealPlan />
              <ShoppingList />
            </>
          )}

          <PriceEditor />

          <div className="pt-8">
            <button
              onClick={() => computePlan()}
              className="w-full btn bg-green-600 text-white py-3"
              disabled={loading}
            >
              {loading ? "Генерируем…" : "Составить меню"}
            </button>
          </div>

          <footer className="pt-4 text-xs text-muted text-center">
            Данные хранятся локально в браузере. Цены — ориентировочные.
          </footer>
        </main>
      </div>
    </ErrorBoundary>
  );
}

function buildShareText(result: any, state: any) {
  const lines = [
    `🍽 Бюджетарь — меню на ${state.days} дней`,
    `👥 ${state.people} чел. • 💰 ${state.budget} ${state.country === "BY" ? "BYN" : "₽"}`,
    `💸 Потрачено: ${result.totalCost} ${state.country === "BY" ? "BYN" : "₽"}`,
    "",
    "Меню:",
  ];
  result.plan.forEach((d: any, i: number) => {
    lines.push(`${i + 1}. ${d.recipe.title} — ${d.cost} ${state.country === "BY" ? "BYN" : "₽"}`);
  });
  lines.push("", "Купить:");
  result.shoppingList.forEach((i: any) => {
    lines.push(`• ${i.name} — ${i.quantityDisplay}`);
  });
  return lines.join("\n");
}
import { useBudgetar } from "../hooks/useBudgetar";
import { useTelegram } from "../hooks/useTelegram";
import { DIET_FILTERS } from "../data/dietFilters";
import { PRODUCTS } from "../data/products";

export function Settings() {
  const {
    state,
    setCountry,
    setBudget,
    setPerMealBudget,
    setPeople,
    setDays,
    toggleDiet,
    toggleHave,
  } = useBudgetar();
  const { user } = useTelegram();

  return (
    <section className="card space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Настройки</h2>
        {user && (
          <span className="text-xs text-muted">@{user.username || user.first_name}</span>
        )}
      </div>

      <div className="row">
        <div className="seg" role="group" aria-label="Страна">
          <button
            onClick={() => setCountry("BY")}
            className={`seg-button ${state.country === "BY" ? "bg-green-600 text-white" : ""}`}
          >
            Беларусь
          </button>
          <button
            onClick={() => setCountry("RU")}
            className={`seg-button ${state.country === "RU" ? "bg-green-600 text-white" : ""}`}
          >
            Россия
          </button>
        </div>
        <label className="flex items-center gap-2 font-medium">
          Бюджет на основные блюда{" "}
          <input
            type="number"
            value={state.budget}
            onChange={(e) => setBudget(parseInt(e.target.value) || 0)}
            className="w-24 px-2 py-1 border rounded"
          />
          <span>{state.country === "BY" ? "BYN" : "₽"}</span>
        </label>
      </div>

      <div className="row">
        <div className="flex items-center gap-2">
          <button onClick={() => setPeople(state.people - 1)} disabled={state.people <= 1}>
            −
          </button>
          <span className="font-medium w-8 text-center">{state.people}</span>
          <button onClick={() => setPeople(state.people + 1)} disabled={state.people >= 8}>
            +
          </button>
          <span className="text-sm text-muted">человек</span>
        </div>
        <label className="flex items-center gap-2 font-medium">
          Дней
          <input
            type="range"
            min="3"
            max="7"
            value={state.days}
            onChange={(e) => setDays(parseInt(e.target.value))}
            className="flex-1 accent-green-600"
          />
          <span className="font-medium w-8 text-center">{state.days}</span>
        </label>
      </div>

      <div className="row">
        <label className="flex items-center gap-2 font-medium">
          Бюджет на приём пищи (опц.)
          <input
            type="number"
            value={state.perMealBudget ?? ""}
            onChange={(e) =>
              setPerMealBudget(e.target.value ? parseInt(e.target.value) : null)
            }
            className="w-24 px-2 py-1 border rounded"
          />
        </label>
      </div>

      <div className="row">
        <h3 className="text-sm font-medium text-muted mb-2">Диетические фильтры</h3>
        <div className="chips flex flex-wrap gap-2">
          {DIET_FILTERS.map((f) => {
            const active = !!state.diet[f.id];
            return (
              <label
                key={f.id}
                className={`chip cursor-pointer border rounded-full px-3 py-1 text-sm transition-colors ${
                  active ? "bg-green-600 text-white border-green-600" : ""
                }`}
                onClick={() => toggleDiet(f.id)}
              >
                <input type="checkbox" className="sr-only" readOnly />
                {f.label}
              </label>
            );
          })}
        </div>
      </div>

      <div className="row">
        <h3 className="text-sm font-medium text-muted mb-2">Есть дома</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {Object.entries(PRODUCTS).slice(0, 12).map(([id, p]) => (
            <label key={id} className="chip cursor-pointer border rounded-full px-3 py-1 text-sm flex items-center justify-between transition-colors">
              <span>{p.name}</span>
              <input
                type="checkbox"
                checked={!!state.have[id]}
                onChange={() => toggleHave(id)}
                className="accent-green-600"
              />
            </label>
          ))}
        </div>
        <button
          onClick={() => {
            Object.keys(PRODUCTS).forEach((id) => toggleHave(id));
          }}
          className="text-xs text-muted underline"
        >
          Отметить всё
        </button>
      </div>
    </section>
  );
}
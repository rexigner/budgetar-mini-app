import { useBudgetar } from "../hooks/useBudgetar";
import { PRODUCTS } from "../data/products";

export function PriceEditor() {
  const { state, updatePrice } = useBudgetar();

  const productEntries = Object.entries(PRODUCTS);

  return (
    <section className="card space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Поправить цены</h2>
        <button
          onClick={() => {
            Object.keys(PRODUCTS).forEach((id) =>
              updatePrice(state.country, id, 0)
            );
          }}
          className="text-xs text-muted underline"
        >
          Сбросить к умолчанию
        </button>
      </div>
      <p className="text-sm text-muted">
        Введите цену из вашего магазина — список пересчитается. Цены хранятся на этом устройстве.
      </p>

      <div className="grid gap-2">
        {productEntries.map(([id, p]) => {
          const current =
            state.prices[state.country]?.[id] ||
            (state.country === "BY" ? p.priceBY : p.priceRU);
          return (
            <div
              key={id}
              className="pe flex items-center justify-between gap-3 p-2 border rounded bg-gray-50"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{p.name}</span>
                {p.isEstimated && (
                  <span className="text-xs text-muted">(≈)</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={current}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    if (!isNaN(v) && v >= 0) {
                      updatePrice(state.country, id, v);
                    }
                  }}
                  className="w-24 px-2 py-1 border rounded text-right"
                />
                <span className="text-xs text-muted">{p.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted">
        Источники: Белстат (декабрь 2025), Росстат (Ярославская область, май 2026).
        Остальные цены — ориентировочные.
      </p>
    </section>
  );
}
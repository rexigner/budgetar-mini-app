import { useBudgetar } from "../hooks/useBudgetar";
import { formatMoney } from "../lib/algorithm";
import { CATEGORIES } from "../data/products";
import { Copy, Send } from "lucide-react";
import { useTelegram } from "../hooks/useTelegram";
import type { ShoppingItem } from "../types";

export function ShoppingList() {
  const { state, result, toggleHave } = useBudgetar();
  const { sendToBot } = useTelegram();

  if (!result || result.shoppingList.length === 0) return null;

  const byCategory = result.shoppingList.reduce(
    (acc: Record<number, ShoppingItem[]>, item: ShoppingItem) => {
      (acc[item.category] = acc[item.category] || []).push(item);
      return acc;
    },
    {} as Record<number, ShoppingItem[]>
  );

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-bold">Список покупок</h2>
      <p className="text-sm text-muted">
        Галочка означает «уже есть дома»
      </p>

      <div className="space-y-3">
        {Object.entries(byCategory as Record<string, ShoppingItem[]>).map(([catIdx, items]) => (
          <div key={catIdx}>
            <h3 className="text-sm font-medium text-muted mb-1 uppercase tracking-wider">
              {CATEGORIES[parseInt(catIdx)]}
            </h3>
            <div className="space-y-1">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className={`flex items-center justify-between p-2 rounded border ${
                    item.haveAtHome ? "bg-green-50 opacity-50" : ""
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={item.haveAtHome}
                      onChange={() => toggleHave(item.productId)}
                      className="accent-green-600"
                    />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-muted">
                        {item.quantityDisplay} •
                        {formatMoney(item.cost, state.country)}
                        {item.isEstimated && " ≈"}
                      </div>
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-3 border-t">
        <button
          onClick={async () => {
            const text = result.shoppingList
              .map((i: any) => `• ${i.name} — ${i.quantityDisplay}`)
              .join("\n");
            await navigator.clipboard.writeText(text);
          }}
          className="flex-1 btn alt flex items-center justify-center gap-2"
        >
          <Copy size={16} /> Скопировать
        </button>
        <button
          onClick={() => sendToBot(buildTelegramText(result, state))}
          className="flex-1 btn bg-green-600 text-white flex items-center justify-center gap-2"
        >
          <Send size={16} /> В Telegram
        </button>
      </div>
    </section>
  );
}

function buildTelegramText(result: any, state: any): string {
  const lines = [
    `<b>🍽 Бюджетарь — меню на ${state.days} дн.</b>`,
    `<b>Бюджет:</b> ${formatMoney(state.budget, state.country)}`,
    `<b>Потрачено:</b> ${formatMoney(result.totalCost, state.country)}`,
    `<b>Осталось:</b> ${formatMoney(result.remaining, state.country)}`,
    "",
    `<b>🛒 Купить:</b>`,
  ];
  result.shoppingList.forEach((i: any) => {
    lines.push(`• ${i.name} — ${i.quantityDisplay}`);
  });
  return lines.join("\n");
}
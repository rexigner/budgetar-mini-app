export interface MealTypeCardProps {
  label: string;
  emoji: string;
  active: boolean;
  onClick: () => void;
}

export function MealTypeCard({ label, emoji, active, onClick }: MealTypeCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg border transition-all ${
        active
          ? "bg-green-600 text-white border-green-600"
          : "bg-white text-muted border-line"
      }`}
    >
      <span className="text-xl">{emoji}</span>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}
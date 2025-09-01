import { cn } from "@/lib/utils";

type ChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
  countText?: string;
};

export const Chip = ({ label, active, onClick, countText }: ChipProps) => (
  <button
    onClick={onClick}
    className={cn(
      "px-3 py-1.5 rounded-full text-sm border transition",
      active ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
    )}
  >
    <span className="font-medium">{label}</span>
    {countText && <span className={cn("ml-2 text-xs", active ? "text-indigo-100" : "text-slate-500")}>{countText}</span>}
  </button>
);

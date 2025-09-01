type MiniBarProps = {
  data: { label: string, v: number }[];
};

export const MiniBarChart = ({ data }: MiniBarProps) => {
  const max = Math.max(...data.map((d) => d.v), 1);
  return (
    <div className="w-full h-28 flex items-end gap-2">
      {data.map((d, i) => (
        <div key={i} className="flex-1">
          <div className="w-full bg-indigo-200 rounded-t-md" style={{ height: `${(d.v / max) * 100}%` }} />
          <div className="text-[10px] text-center text-slate-500 mt-1">{d.label}</div>
        </div>
      ))}
    </div>
  );
};

type ProgressProps = {
  value: number;
};

export const Progress = ({ value }: ProgressProps) => (
  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
    <div className="h-full bg-indigo-600" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);

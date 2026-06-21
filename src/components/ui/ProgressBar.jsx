export default function ProgressBar({
  value = 0,
  label,
  showPercent = true,
  size = "md",
  tone = "primary",
}) {
  const clamped = Math.max(0, Math.min(100, value));

  const heights = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-3.5",
  };

  const tones = {
    primary: "bg-blue-600",
    success: "bg-green-600",
    accent: "bg-orange-500",
  };

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-700">
          {label && <span>{label}</span>}
          {showPercent && <span className="text-slate-900">{Math.round(clamped)}%</span>}
        </div>
      )}
      <div
        className={`relative w-full overflow-hidden rounded-full bg-slate-200 ${heights[size]}`}
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${tones[tone]} transition-[width] duration-700 ease-out relative`}
          style={{ width: `${clamped}%` }}
        >
          {clamped > 0 && (
            <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/3 rounded-full bg-white shadow-[0_0_0_2px_#2563eb]" />
          )}
        </div>
      </div>
    </div>
  );
}

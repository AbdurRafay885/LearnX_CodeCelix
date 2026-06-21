const VARIANTS = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-600/20",
  secondary:
    "bg-slate-900 text-white hover:bg-slate-800",
  outline:
    "bg-transparent text-blue-600 border border-blue-600/40 hover:bg-blue-100",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-50",
  accent:
    "bg-orange-500 text-white hover:brightness-95 shadow-sm shadow-orange-500/20",
};

const SIZES = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
        "transition-all duration-200 active:scale-[0.97]",
        "disabled:opacity-50 disabled:pointer-events-none",
        VARIANTS[variant],
        SIZES[size],
        className,
      ].join(" ")}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon className="h-4 w-4" />}
      {children}
      {Icon && iconPosition === "right" && <Icon className="h-4 w-4" />}
    </Component>
  );
}

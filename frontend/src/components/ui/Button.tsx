 import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "gray";
type Size = "md" | "lg" | "sm";

type Props = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  const base =
    "inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses: Record<Variant, string> = {
    primary:
      "bg-kw-primary text-white hover:bg-kw-primary-hover active:bg-kw-primary-active",
    gray:
      "bg-kw-gray-btn text-slate-900 hover:bg-kw-gray-btn-hover active:bg-slate-200"
  };

  const sizeClasses: Record<Size, string> = {
    sm: "h-8 rounded-2xl px-3 text-xs",
    md: "h-10 rounded-[10px] px-4 text-sm",
    lg: "h-12 rounded-[10px] px-6 text-base"
  };

  return (
    <button
      type="button"
      className={clsx(base, variantClasses[variant], sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}


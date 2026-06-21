import { cn } from "@/lib/utils";

type BadgeVariant = "lime" | "muted" | "success" | "warning" | "danger";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  lime: "bg-brand-lime/10 text-brand-lime border-brand-lime/25",
  muted: "bg-brand-slate text-brand-text-muted border-brand-border",
  success: "bg-green-500/10 text-green-400 border-green-500/25",
  warning: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  danger: "bg-red-500/10 text-red-400 border-red-500/25",
};

export default function Badge({ variant = "muted", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

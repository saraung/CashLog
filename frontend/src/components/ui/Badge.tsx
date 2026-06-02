import { CATEGORY_BG } from "@/types";
import { cn } from "@/lib/utils";

interface BadgeProps {
  category: string;
  className?: string;
}

export function Badge({ category, className }: BadgeProps) {
  const style = CATEGORY_BG[category] || CATEGORY_BG["Others"];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        style,
        className
      )}
    >
      {category}
    </span>
  );
}

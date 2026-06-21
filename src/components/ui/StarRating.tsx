import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

export default function StarRating({ rating, reviewCount, className }: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.min(Math.max(rating - i, 0), 1);
          return (
            <span key={i} className="relative w-3.5 h-3.5">
              {/* Background (empty) star */}
              <Star className="w-3.5 h-3.5 text-brand-muted fill-brand-muted absolute inset-0" />
              {/* Foreground (filled) star — clipped to fill amount */}
              {fill > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fill * 100}%` }}
                >
                  <Star className="w-3.5 h-3.5 text-brand-lime fill-brand-lime" />
                </span>
              )}
            </span>
          );
        })}
      </div>
      <span className="text-xs font-semibold text-brand-lime">{rating.toFixed(1)}</span>
      {reviewCount !== undefined && (
        <span className="text-xs text-brand-text-muted">({reviewCount})</span>
      )}
    </div>
  );
}

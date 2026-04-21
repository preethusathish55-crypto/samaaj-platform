import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ variant = "default" }: { variant?: "default" | "light" }) {
  const textColor = variant === "light" ? "text-primary-foreground" : "text-foreground";
  const subColor = variant === "light" ? "text-primary-foreground/70" : "text-muted-foreground";

  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-gold shadow-gold transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 48 48" className="h-7 w-7 text-gold-foreground" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 10c5.5 0 10 4.5 10 10 0 2.7-1.07 5.14-2.82 6.94 4.77 2.1 8.25 6.59 8.82 11.91H8c.58-5.33 4.07-9.81 8.86-11.91A9.94 9.94 0 0 1 14 20c0-5.5 4.5-10 10-10Z" fill="currentColor" opacity=".95"/>
          <path d="M24 4c10.1 0 18.3 8.2 18.3 18.3v16.2H5.7V22.3C5.7 12.2 13.9 4 24 4Z" stroke="currentColor" strokeWidth="3" opacity=".35"/>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.6rem] font-semibold tracking-tight", textColor)}>Samaaj</span>
        <span className={cn("mt-1 text-[11px] uppercase tracking-[0.24em]", subColor)}>Community-first platform</span>
      </span>
    </Link>
  );
}

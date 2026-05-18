import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 cursor-pointer",
        variant === "primary" && "bg-blue hover:bg-blue/80 text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/20",
        variant === "ghost" && "border border-border-2 text-text hover:border-blue hover:text-blue bg-transparent",
        variant === "outline" && "border border-blue text-blue hover:bg-blue/10 bg-transparent",
        size === "sm" && "text-sm px-3.5 py-1.5",
        size === "md" && "text-sm px-5 py-2.5",
        size === "lg" && "text-base px-7 py-3",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

import { cn } from "@/lib/utils";
export function SectionTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-block text-xs font-semibold uppercase tracking-widest text-blue mb-3", className)}>
      {children}
    </span>
  );
}

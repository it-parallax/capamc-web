import { cn } from "@/lib/cn";

type Accent = "seal" | "jade" | "gold";

const accentBar: Record<Accent, string> = {
  seal: "bg-seal",
  jade: "bg-jade",
  gold: "bg-gold",
};

/** 内容卡片：顶部一条 accent 色条编码分类（seal/jade/gold）。 */
export function Card({
  accent = "seal",
  className,
  children,
}: {
  accent?: Accent;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-card border border-line bg-paper",
        "transition-shadow duration-[var(--motion-base)] hover:shadow-[0_12px_40px_-24px_rgba(23,26,33,0.45)]",
        className,
      )}
    >
      <span className={cn("absolute inset-x-0 top-0 h-1", accentBar[accent])} />
      <div className="p-6">{children}</div>
    </div>
  );
}

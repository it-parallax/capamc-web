import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-seal text-paper hover:bg-seal-deep border border-transparent",
  outline:
    "border border-ink text-ink hover:bg-ink hover:text-paper bg-transparent",
  ghost: "text-ink hover:text-seal border border-transparent",
};

/** 统一按钮/链接。外链（http…）自动新开页并加 rel。 */
export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-pill px-5 py-2.5 text-sm font-medium",
    "transition-colors duration-[var(--motion-fast)]",
    variants[variant],
    className,
  );
  const external = /^https?:\/\//.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

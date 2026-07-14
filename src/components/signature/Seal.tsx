import { cn } from "@/lib/cn";

/**
 * 印章（signature 元素）—— 全站品牌标记。
 * 纯 CSS，hover 时轻微「盖章」微动效（transform + 过渡）。
 * 换主题若要替换签名元素，只改本目录，不动页面骨架。
 */
export function Seal({
  size = 44,
  chars = ["华", "人", "家", "长"],
  className,
  interactive = true,
}: {
  size?: number;
  chars?: string[];
  className?: string;
  interactive?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-grid shrink-0 grid-cols-2 place-items-center rounded-seal bg-seal text-paper select-none",
        interactive &&
          "transition-transform duration-[var(--motion-base)] ease-[var(--ease-seal)] hover:-rotate-3 hover:scale-105",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-[3px] rounded-[3px] border border-paper/35" />
      {chars.slice(0, 4).map((c, i) => (
        <span
          key={i}
          className="font-cjk-serif leading-none"
          style={{ fontSize: size * 0.3 }}
        >
          {c}
        </span>
      ))}
    </span>
  );
}

import Image from "next/image";
import { cn } from "@/lib/cn";
import { publicImageExists } from "@/lib/assets";

/**
 * 图片框：
 * - public/ 下存在该文件 → 用 next/image 渲染，并做 duotone 处理融入色板。
 * - 文件缺失 → 显示得体的印章色占位（大字「华」）。之后把真图放进 public/images 即自动生效。
 */
export function ImageFrame({
  src,
  alt = "",
  className,
  rounded = "rounded-card",
}: {
  src?: string;
  alt?: string;
  className?: string;
  rounded?: string;
}) {
  const ok = publicImageExists(src);
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-paper-sunk",
        rounded,
        className,
      )}
    >
      {ok ? (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-gradient-to-br from-seal/15 via-paper-sunk to-jade/10"
        >
          <span className="font-cjk-serif text-[28%] leading-none text-seal/25 select-none">
            华
          </span>
        </div>
      )}
    </div>
  );
}

import Image from "next/image";
import { cn } from "@/lib/cn";

/** 官方 CAPA-MC logo（含中英文字与 501(c)(3) 标识）。 */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/logo.png"
      alt="CAPA-MC · 蒙郡华裔家长联合会"
      width={249}
      height={263}
      priority={priority}
      className={cn("w-auto", className)}
    />
  );
}

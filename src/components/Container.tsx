import { cn } from "@/lib/cn";

/** 居中内容容器，最大宽走 --container-content 令牌 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-content px-gutter", className)}>
      {children}
    </div>
  );
}

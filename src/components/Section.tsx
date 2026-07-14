import { cn } from "@/lib/cn";
import { Container } from "@/components/Container";

/**
 * 分区：左窄栏放 mono 标签（eyebrow），右宽栏放内容——非对称栅格。
 * eyebrow 编码"这是第几块/什么块"的语义，而非纯装饰。
 */
export function Section({
  eyebrow,
  children,
  sunk = false,
  className,
  id,
}: {
  eyebrow?: string;
  children: React.ReactNode;
  sunk?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("py-16 sm:py-24", sunk && "bg-paper-sunk", className)}
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[12rem_1fr] lg:gap-12">
          {eyebrow ? (
            <div className="lg:pt-1">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
                <span className="h-2 w-2 rounded-[2px] bg-seal" />
                {eyebrow}
              </span>
            </div>
          ) : (
            <div className="hidden lg:block" />
          )}
          <div>{children}</div>
        </div>
      </Container>
    </section>
  );
}

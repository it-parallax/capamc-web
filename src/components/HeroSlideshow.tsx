"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export type Slide = { title: string; image: string; imageAlt?: string };

/**
 * 首页 Hero 图轮播（改编自原站 Community / Advocacy / Learning 幻灯）。
 * - 固定宽高比 + object-cover：任意尺寸照片都能裁切填满，无需手动改图。
 * - 交叉淡入淡出；自动播放，尊重「减少动态效果」（则不自动切换）。
 */
export function HeroSlideshow({
  slides,
  className,
}: {
  slides: Slide[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;
    timer.current = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      5000,
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [slides.length]);

  const go = (i: number) => {
    setActive(i);
    if (timer.current) clearInterval(timer.current);
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card border border-line bg-paper-sunk",
        className,
      )}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.image}
          aria-hidden={i !== active}
          className={cn(
            "absolute inset-0 transition-opacity duration-[var(--motion-slow)] ease-[var(--ease-seal)]",
            i === active ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt ?? slide.title}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-pill bg-paper/90 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ink">
            {slide.title}
          </span>
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute bottom-4 right-4 flex gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => go(i)}
              aria-label={slide.title}
              aria-current={i === active}
              className={cn(
                "h-2.5 rounded-pill transition-all",
                i === active
                  ? "w-6 bg-paper"
                  : "w-2.5 bg-paper/50 hover:bg-paper/80",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

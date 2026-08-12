"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FadeImage } from "@/components/ui/fade-image";
import { Reveal } from "@/components/motion/reveal";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const showcase = projects.slice(0, 8);

/**
 * Dải công trình cuộn ngang do người dùng điều khiển: vuốt, kéo hoặc bấm nút mũi tên.
 * Cuộn dọc trang không đụng tới dải này — trước đây dải bị buộc vào tiến độ cuộn dọc
 * nên ảnh vừa chạy ngang vừa chạy dọc, khách chưa kịp nhìn đã trôi mất.
 */
export function ProjectMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    syncEdges();
    window.addEventListener("resize", syncEdges);
    return () => window.removeEventListener("resize", syncEdges);
  }, [syncEdges]);

  /** Trượt đúng một thẻ mỗi lần bấm */
  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const width = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-charcoal py-16 text-porcelain lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-steel uppercase">
              Công trình
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
              Ảnh chụp tại nhà khách, không phải ảnh mẫu
            </h2>
          </div>

          <div className="flex items-center gap-5">
            {/* Nút điều hướng: chỉ hữu ích khi có chuột, trên cảm ứng khách vuốt trực tiếp */}
            <div className="hidden items-center gap-2 lg:flex">
              <ArrowButton
                direction="prev"
                disabled={atStart}
                onClick={() => step(-1)}
              />
              <ArrowButton direction="next" disabled={atEnd} onClick={() => step(1)} />
            </div>
            <Link
              href="/du-an"
              className="link-underline inline-block py-3 text-sm font-medium tracking-wide text-aluminium"
            >
              Xem tất cả công trình
            </Link>
          </div>
        </Reveal>
      </div>

      {/*
        data-lenis-prevent: cuộn quán tính của Lenis chỉ lo trục dọc, nếu không đánh dấu
        thì thao tác cuộn ngang bằng trackpad trong vùng này bị Lenis nuốt mất.
        scroll-pl-* khớp với padding trái: thiếu nó thì điểm snap nằm sát mép container,
        trình duyệt tự kéo thêm một đoạn nên dải không bao giờ về đúng vị trí đầu.
      */}
      <div
        ref={trackRef}
        data-lenis-prevent
        onScroll={syncEdges}
        className="mt-12 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-5 lg:scroll-pl-10 lg:gap-5 lg:px-10"
      >
        {showcase.map((project) => (
          <div key={project.slug} className="snap-start">
            <ProjectCard {...project} />
          </div>
        ))}
      </div>

      {/* Gợi ý thao tác cho màn cảm ứng */}
      <p className="mt-2 px-5 text-[13px] tracking-wide text-steel lg:hidden">
        Vuốt ngang để xem thêm công trình
      </p>
    </section>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Xem công trình trước" : "Xem công trình tiếp theo"}
      className={cn(
        "flex h-11 w-11 items-center justify-center border transition-colors",
        disabled
          ? "cursor-not-allowed border-graphite text-graphite"
          : "border-aluminium/50 text-porcelain hover:border-porcelain hover:bg-porcelain/10",
      )}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={direction === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function ProjectCard({ title, category, image }: (typeof projects)[number]) {
  return (
    <figure className="group w-[260px] shrink-0 sm:w-[320px] lg:w-[380px]">
      {/* Mọi thẻ cùng chiều cao để dòng chú thích thẳng hàng khi kéo ngang */}
      <FadeImage
        src={image}
        alt={title}
        width={900}
        height={1200}
        sizes="(min-width: 1024px) 380px, 300px"
        className="h-[320px] w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] lg:h-[420px]"
        wrapperClassName="w-full bg-graphite"
      />
      <figcaption className="mt-4">
        <p className="font-display text-base font-semibold tracking-tight">{title}</p>
        <p className="mt-1 text-[13px] tracking-wide text-steel sm:text-xs">{category}</p>
      </figcaption>
    </figure>
  );
}

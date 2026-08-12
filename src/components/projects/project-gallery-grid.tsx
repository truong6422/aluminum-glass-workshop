"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FadeImage } from "@/components/ui/fade-image";
import { projects } from "@/data/projects";
import { siteInfo } from "@/data/site-info";
import { cn } from "@/lib/utils";

/** Lưới công trình có lọc theo hạng mục, sắp xếp lại mượt bằng layout animation */
export function ProjectGalleryGrid() {
  const categories = useMemo(
    () => ["Tất cả", ...new Set(projects.map((p) => p.category))],
    [],
  );
  const [active, setActive] = useState("Tất cả");
  const reduced = useReducedMotion();

  const visible =
    active === "Tất cả" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "relative px-5 py-3 text-[13px] font-medium tracking-wide transition-colors",
              active === category ? "text-porcelain" : "text-graphite hover:text-charcoal",
            )}
          >
            {active === category && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 bg-charcoal"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-12 border-t border-mist pt-8 text-sm text-graphite">
          Chưa có ảnh cho hạng mục này. Gọi {siteInfo.phoneDisplay} để xưởng gửi ảnh
          công trình tương tự qua Zalo.
        </p>
      )}

      <motion.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.figure
              key={project.slug}
              layout={!reduced}
              {...(reduced
                ? {}
                : {
                    initial: { opacity: 0, scale: 0.96 },
                    animate: { opacity: 1, scale: 1 },
                    exit: { opacity: 0, scale: 0.96 },
                  })}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <FadeImage
                src={project.image}
                alt={project.title}
                width={1000}
                height={1300}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={cn(
                  "w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]",
                  project.orientation === "landscape"
                    ? "h-[260px] lg:h-[300px]"
                    : "h-[340px] lg:h-[430px]",
                )}
                wrapperClassName="w-full"
              />
              <figcaption className="mt-4">
                <p className="font-display text-base font-semibold tracking-tight">
                  {project.title}
                </p>
                <p className="mt-1 text-[13px] tracking-wide text-pewter sm:text-xs">
                  {project.category} · {project.location}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

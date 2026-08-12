"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  /** Độ trễ giữa các từ (giây) */
  stagger?: number;
};

/**
 * Tách câu thành từng từ và cho hiện lên lần lượt.
 * Tách theo từ (không theo ký tự) để dấu tiếng Việt không bị vỡ.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.055,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  // Giảm chuyển động: in thẳng câu chữ, không tách từ, không khung cắt
  if (reduced) return <span className={className}>{text}</span>;

  return (
    <span className={cn("inline-block", className)}>
      {words.map((word, i) => (
        // Khung cắt được nới thêm bằng padding rồi bù lại bằng margin âm:
        // dấu tiếng Việt (ằ, ộ) và dấu phẩy vượt quá line-height nên sẽ bị xén nếu khung khít.
        <span
          key={`${word}-${i}`}
          className="inline-block -mt-[0.14em] -mb-[0.26em] overflow-hidden pt-[0.14em] pb-[0.26em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "150%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

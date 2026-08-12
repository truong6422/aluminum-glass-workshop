"use client";

import { motion, useReducedMotion } from "motion/react";
import { siteInfo } from "@/data/site-info";
import { telHref } from "@/lib/utils";

/**
 * Thanh liên hệ nổi ở đáy màn hình điện thoại — khách chỉ cần một chạm để gọi.
 * Ẩn trên desktop vì header đã có sẵn số điện thoại.
 */
export function ContactDock() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      {...(reduced ? {} : { initial: { y: 90 }, animate: { y: 0 } })}
      transition={{ delay: 1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 sm:hidden"
    >
      {/*
        Nền xanh nhạt với chữ trắng chỉ đạt 3:1 — dưới ngưỡng 4.5:1 của chữ thường.
        Đổi thành nền đậm / nền sáng: hai nút vẫn phân biệt rõ mà chữ luôn đọc được.
      */}
      <a
        href={telHref(siteInfo.phone)}
        className="flex items-center justify-center gap-2 bg-charcoal py-4 text-sm font-semibold tracking-wide text-porcelain"
      >
        Gọi ngay
      </a>
      <a
        href={siteInfo.zalo}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 border-t border-l border-aluminium bg-porcelain py-4 text-sm font-semibold tracking-wide text-charcoal"
      >
        Nhắn Zalo
      </a>
    </motion.div>
  );
}

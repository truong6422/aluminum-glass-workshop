"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navLinks, siteInfo } from "@/data/site-info";
import { cn, telHref } from "@/lib/utils";

/** Menu toàn màn hình cho màn hình nhỏ */
export function MobileNav({ onDark = false }: { onDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  // Khoá cuộn nền khi menu mở
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Mở menu"
        className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
      >
        <span className="relative block h-3 w-6">
          <span
            className={cn(
              "absolute inset-x-0 top-0 h-px transition-colors",
              onDark ? "bg-white" : "bg-charcoal",
            )}
          />
          <span
            className={cn(
              "absolute inset-x-0 bottom-0 h-px transition-colors",
              onDark ? "bg-white" : "bg-charcoal",
            )}
          />
        </span>
      </button>

      {/*
        Lớp phủ phải nằm thẳng trong <body>: header có transform (để tự ẩn khi cuộn),
        mà phần tử có transform trở thành gốc toạ độ cho các con position:fixed —
        để nguyên trong header thì menu chỉ cao bằng header thay vì kín màn hình.
      */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                {...(reduced
                  ? {}
                  : {
                      initial: { clipPath: "inset(0 0 100% 0)" },
                      animate: { clipPath: "inset(0 0 0% 0)" },
                      exit: { clipPath: "inset(0 0 100% 0)" },
                    })}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-[60] bg-porcelain"
              >
                <div className="flex h-full flex-col px-6 py-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold tracking-[0.16em] uppercase">
                      Chức Window
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Đóng menu"
                      className="-mr-2 flex h-11 w-11 items-center justify-center text-2xl leading-none"
                    >
                      ×
                    </button>
                  </div>

                  <nav className="mt-14 flex flex-col gap-2">
                    {navLinks.map((link, i) => (
                      <motion.div
                        key={link.href}
                        {...(reduced
                          ? {}
                          : {
                              initial: { opacity: 0, y: 24 },
                              animate: { opacity: 1, y: 0 },
                            })}
                        transition={{ delay: 0.15 + i * 0.07, duration: 0.6 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block border-b border-mist py-4 font-display text-3xl font-semibold tracking-tight"
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    ))}
                  </nav>

                  <div className="mt-auto space-y-3">
                    <a
                      href={telHref(siteInfo.phone)}
                      className="flex items-center justify-center bg-charcoal py-4 font-medium tracking-wide text-porcelain"
                    >
                      Gọi {siteInfo.phoneDisplay}
                    </a>
                    <a
                      href={siteInfo.zalo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center border border-charcoal py-4 font-medium tracking-wide"
                    >
                      Nhắn Zalo
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

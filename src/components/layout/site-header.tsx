"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { navLinks, siteInfo } from "@/data/site-info";
import { cn, telHref } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";

/** Header dính, chuyển sang nền kính mờ khi bắt đầu cuộn */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Trên điện thoại, header và thanh gọi nhanh chiếm tới 15% chiều cao màn hình.
      // Cuộn xuống thì thu header lại để nhường chỗ đọc, cuộn lên là hiện ngay.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 240);
        lastY = y;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Chỉ trang chủ có hero ảnh tối chạy dưới header; lúc đó chữ phải sáng mới đọc được.
  // Khi đã cuộn, header chuyển sang nền kính sáng nên dùng lại màu chữ tối.
  const onDarkHero = pathname === "/" && !scrolled;

  return (
    <motion.header
      {...(reduced ? {} : { initial: { y: -70, opacity: 0 }, animate: { y: 0, opacity: 1 } })}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass-panel py-3 shadow-[0_1px_24px_rgba(16,18,20,0.07)]" : "py-5",
        // Chỉ ẩn ở khổ nhỏ; desktop rộng rãi nên giữ thanh điều hướng luôn hiện
        hidden ? "-translate-y-full lg:translate-y-0" : "translate-y-0",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 lg:px-10">
        <Link href="/" className="group flex items-baseline gap-2 py-3">
          <span
            className={cn(
              "font-display text-lg font-extrabold tracking-[0.16em] uppercase transition-colors",
              onDarkHero ? "text-white" : "text-charcoal",
            )}
          >
            Chức
          </span>
          <span
            className={cn(
              "font-display text-lg font-light tracking-[0.16em] uppercase transition-colors",
              onDarkHero ? "text-mist" : "text-pewter",
            )}
          >
            Window
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "link-underline text-[13px] font-medium tracking-[0.1em] uppercase transition-colors",
                  onDarkHero
                    ? active
                      ? "text-white"
                      : "text-mist hover:text-white"
                    : active
                      ? "text-charcoal"
                      : "text-pewter hover:text-charcoal",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={telHref(siteInfo.phone)}
            className={cn(
              "hidden items-center gap-2 px-5 py-2.5 text-[13px] font-medium tracking-wide transition-colors sm:inline-flex",
              onDarkHero
                ? "bg-porcelain text-charcoal hover:bg-white"
                : "bg-charcoal text-porcelain hover:bg-graphite",
            )}
          >
            <PhoneIcon />
            {siteInfo.phoneDisplay}
          </a>
          <MobileNav onDark={onDarkHero} />
        </div>
      </div>
    </motion.header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

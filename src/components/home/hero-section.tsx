"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SplitText } from "@/components/motion/split-text";
import { FadeImage } from "@/components/ui/fade-image";
import { siteInfo } from "@/data/site-info";
import { telHref } from "@/lib/utils";

/** Hero: ảnh công trình trôi chậm hơn chữ khi cuộn (parallax) */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const reduced = useReducedMotion();
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  // Ảnh nền là công trình chụp ban ngày, nền sáng — cần lớp phủ đủ đậm để chữ trắng đọc rõ
  const overlay = useTransform(scrollYProgress, [0, 1], [0.52, 0.72]);

  // Giảm chuyển động: bỏ parallax và hiệu ứng hiện dần, giữ nguyên lớp phủ đậm nhất
  const fadeIn = reduced ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 } };
  const slideUp = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <motion.div
        style={reduced ? undefined : { y: imageY }}
        className="absolute inset-0 -z-10 scale-110"
      >
        <FadeImage
          src="/gallery/cong-trinh-biet-thu-hien-dai.jpg"
          alt="Công trình biệt thự sử dụng hệ cửa nhôm kính do Chức Window thi công"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          wrapperClassName="h-full w-full"
        />
      </motion.div>
      <motion.div
        style={reduced ? { opacity: 0.62 } : { opacity: overlay }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/60 to-ink"
      />
      {/*
        Lớp phủ riêng cho nửa dưới — nơi đặt chữ. Ảnh công trình có mảng tường trắng,
        nếu chỉ dựa vào lớp phủ đều thì chữ trắng rơi xuống dưới ngưỡng tương phản 3:1.
      */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[78%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />

      <motion.div
        style={reduced ? undefined : { y: contentY }}
        className="mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-20 lg:px-10 lg:pb-28"
      >
        <motion.p
          {...fadeIn}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="mb-5 text-[13px] sm:text-[12px] font-medium tracking-[0.28em] text-glass-soft uppercase"
        >
          {siteInfo.legalName} · {siteInfo.area}
        </motion.p>

        <h1 className="max-w-4xl font-display text-[30px] leading-[1.1] font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.06] lg:text-7xl">
          <SplitText text="Nhôm kính làm chuẩn" delay={0.3} />
          <span className="mt-2 block text-mist">
            <SplitText text="từ khâu đo tới lúc bàn giao" delay={0.55} />
          </span>
        </h1>

        <motion.p
          {...slideUp}
          transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:mt-7 sm:text-lg"
        >
          Xưởng sản xuất cửa nhôm Owin, tủ bếp inox cánh kính và cầu thang kính.
          Nhận đo đạc, gia công và lắp đặt trọn gói cho nhà ở và công trình dân dụng.
        </motion.p>

        <motion.div
          {...slideUp}
          transition={{ delay: 1.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
        >
          <a
            href={telHref(siteInfo.phone)}
            className="group relative overflow-hidden bg-porcelain px-8 py-4 text-center text-sm font-semibold tracking-wide text-charcoal"
          >
            <span className="relative z-10">Gọi báo giá {siteInfo.phoneDisplay}</span>
            <span className="absolute inset-0 -translate-x-full bg-glass-soft transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
          </a>
          <Link
            href="/du-an"
            className="border border-aluminium/60 px-8 py-4 text-center text-sm font-medium tracking-wide text-porcelain transition-colors hover:border-porcelain hover:bg-porcelain/10"
          >
            Xem công trình
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        {...fadeIn}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[11px] tracking-[0.24em] text-aluminium uppercase">
          Cuộn
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-aluminium to-transparent" />
      </motion.div>
    </section>
  );
}

"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type FadeImageProps = Omit<ImageProps, "onLoad"> & {
  /** Class cho khung bọc, dùng đặt tỉ lệ khung hình */
  wrapperClassName?: string;
};

/**
 * Ảnh nổi dần khi tải xong, kèm nền giữ chỗ để bố cục không nhảy.
 * Dùng cho mọi ảnh công trình trong site.
 */
export function FadeImage({
  wrapperClassName,
  className,
  alt,
  ...props
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-mist", wrapperClassName)}>
      <Image
        {...props}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={cn(
          "transition-[opacity,transform,filter] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
          loaded ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-md",
          className,
        )}
      />
    </div>
  );
}

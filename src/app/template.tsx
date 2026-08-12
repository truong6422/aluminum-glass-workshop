"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Chuyển cảnh giữa các trang: nội dung mới hiện dần và trượt lên nhẹ.
 * Dùng template thay vì layout để hiệu ứng chạy lại mỗi lần đổi route.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

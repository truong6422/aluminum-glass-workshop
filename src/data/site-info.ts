/**
 * Thông tin xưởng — lấy từ trang Facebook chính thức của Chức Window.
 * Các trường đánh dấu TODO cần chủ xưởng xác nhận trước khi chạy thật.
 */
export const siteInfo = {
  name: "Chức Window",
  legalName: "Chức Nhôm Owin TB",
  tagline: "Nhôm Owin cao cấp · Tủ bếp inox cánh kính · Cầu thang kính",
  description:
    "Xưởng sản xuất và thi công nhôm kính tại Thái Bình. Nhận đo đạc, gia công và lắp đặt cửa nhôm Owin, tủ bếp inox cánh kính, cầu thang kính và vách kính cường lực cho nhà ở, cửa hàng và công trình dân dụng.",
  phone: "0962285629",
  phoneDisplay: "0962 285 629",
  // TODO: bổ sung địa chỉ xưởng chi tiết
  area: "Thái Bình",
  facebook: "https://www.facebook.com/duong.chuc.7965",
  zalo: "https://zalo.me/0962285629",
  workingHours: "Thứ 2 – Chủ nhật · 7:30 – 18:00",
} as const;

export const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/du-an", label: "Công trình" },
  { href: "/quy-trinh", label: "Quy trình" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;

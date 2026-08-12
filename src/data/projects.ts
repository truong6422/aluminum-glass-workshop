import type { Project, ProcessStep } from "@/types/catalog";

const g = (name: string) => `/gallery/${name}.jpg`;

/**
 * Công trình đã thi công. Tên và địa điểm để ở mức khu vực,
 * TODO: chủ xưởng bổ sung tên công trình cụ thể nếu muốn.
 */
export const projects: Project[] = [
  {
    slug: "biet-thu-hien-dai-mai-nhat",
    title: "Biệt thự mái Nhật",
    category: "Trọn gói nhôm kính",
    location: "Thái Bình",
    image: g("cong-trinh-biet-thu-hien-dai"),
    orientation: "landscape",
  },
  {
    slug: "nha-pho-cua-lua-kinh-lon",
    title: "Nhà phố vách kính lớn",
    category: "Cửa sổ & cửa lùa kính",
    location: "Thái Bình",
    image: g("cua-lua-ban-cong-kinh-lon"),
    orientation: "portrait",
  },
  {
    slug: "cua-chinh-van-go-biet-thu",
    title: "Cửa chính vân gỗ 4 cánh",
    category: "Cửa đi nhôm Owin",
    location: "Thái Bình",
    image: g("cua-bon-canh-van-go-sanh-da"),
    orientation: "portrait",
  },
  {
    slug: "bep-canh-kinh-den",
    title: "Tủ bếp cánh kính đen",
    category: "Tủ bếp inox cánh kính",
    location: "Thái Bình",
    image: g("tu-bep-den-cao-cap"),
    orientation: "landscape",
  },
  {
    slug: "cua-nhom-xam-nha-mai-bang",
    title: "Cửa nhôm ghi xám",
    category: "Cửa đi nhôm Owin",
    location: "Thái Bình",
    image: g("cua-nhom-xam-hai-canh"),
    orientation: "portrait",
  },
  {
    slug: "cua-so-tuong-da",
    title: "Cửa sổ trên tường đá",
    category: "Cửa sổ & cửa lùa kính",
    location: "Thái Bình",
    image: g("cua-so-nhom-tuong-da"),
    orientation: "portrait",
  },
  {
    slug: "biet-thu-tan-co-dien",
    title: "Biệt thự tân cổ điển",
    category: "Trọn gói nhôm kính",
    location: "Thái Bình",
    image: g("biet-thu-tan-co-dien"),
    orientation: "portrait",
  },
  {
    slug: "dao-bep-inox-canh-kinh",
    title: "Đảo bếp inox cánh kính",
    category: "Tủ bếp inox cánh kính",
    location: "Thái Bình",
    image: g("tu-bep-den-dao-bep"),
    orientation: "landscape",
  },
  {
    slug: "cua-bon-canh-hoa-van",
    title: "Cửa 4 cánh hoa văn",
    category: "Cửa đi nhôm Owin",
    location: "Thái Bình",
    image: g("cua-bon-canh-nhom-xam-hoa-van"),
    orientation: "portrait",
  },
  {
    slug: "nha-hoan-thien-san-vuon",
    title: "Nhà hoàn thiện sân vườn",
    category: "Trọn gói nhôm kính",
    location: "Thái Bình",
    image: g("nha-hoan-thien-san-vuon"),
    orientation: "portrait",
  },
  {
    slug: "khoa-van-tay-cua-chinh",
    title: "Khoá vân tay cửa chính",
    category: "Cửa đi nhôm Owin",
    location: "Thái Bình",
    image: g("khoa-van-tay-cua-nhom"),
    orientation: "portrait",
  },
  {
    slug: "cua-chinh-xam-sanh-da",
    title: "Cửa chính ghi xám sảnh đá",
    category: "Cửa đi nhôm Owin",
    location: "Thái Bình",
    image: g("cua-chinh-xam-sanh-da"),
    orientation: "portrait",
  },
  {
    slug: "hoa-van-kinh-ma-vang",
    title: "Hoa văn kính mạ vàng",
    category: "Cửa đi nhôm Owin",
    location: "Thái Bình",
    image: g("khoa-van-tay-hoa-van-luc-giac"),
    orientation: "portrait",
  },
  {
    slug: "biet-thu-cua-nhom-kinh",
    title: "Biệt thự hệ cửa đồng bộ",
    category: "Trọn gói nhôm kính",
    location: "Thái Bình",
    image: g("biet-thu-cua-nhom-kinh"),
    orientation: "portrait",
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Tiếp nhận & tư vấn",
    description:
      "Gọi hotline hoặc nhắn Zalo, mô tả hạng mục cần làm. Xưởng tư vấn hệ nhôm, loại kính và màu phù hợp với công trình.",
  },
  {
    index: "02",
    title: "Khảo sát, đo đạc",
    description:
      "Thợ tới tận nơi đo ô chờ, kiểm tra kết cấu tường và hướng mở. Đo miễn phí trong khu vực Thái Bình.",
  },
  {
    index: "03",
    title: "Báo giá & chốt mẫu",
    description:
      "Báo giá chi tiết theo m², liệt kê rõ hệ nhôm, độ dày kính và phụ kiện. Chốt mẫu rồi mới đưa vào sản xuất.",
  },
  {
    index: "04",
    title: "Gia công tại xưởng",
    description:
      "Cắt, phay, lắp ráp tại xưởng theo đúng số đo. Kiểm tra vuông góc và độ kín trước khi xuất hàng.",
  },
  {
    index: "05",
    title: "Lắp đặt & nghiệm thu",
    description:
      "Lắp đặt, căn chỉnh cánh, thử đóng mở và bàn giao. Hướng dẫn cách vệ sinh, bảo dưỡng ray và gioăng.",
  },
  {
    index: "06",
    title: "Bảo hành",
    description:
      "Bảo hành khung nhôm và phụ kiện theo cam kết. Có sự cố chỉ cần gọi, xưởng cử thợ xuống xử lý.",
  },
];

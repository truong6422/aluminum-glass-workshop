import type { ProductCategory } from "@/types/catalog";

const g = (name: string) => `/gallery/${name}.jpg`;

/**
 * Bốn nhóm sản phẩm chính của xưởng.
 * Ảnh lấy từ công trình thực tế đã bàn giao.
 */
export const productCategories: ProductCategory[] = [
  {
    slug: "cua-di-nhom-owin",
    name: "Cửa đi nhôm Owin",
    summary: "Cửa chính 2 – 4 cánh, hệ nhôm Owin sơn tĩnh điện hoặc phủ vân gỗ.",
    description:
      "Cửa đi là hạng mục xưởng làm nhiều nhất: cửa chính 2 cánh, 4 cánh cho nhà phố và biệt thự. Khung nhôm hệ Owin dày dặn, kết hợp kính cường lực và phụ kiện đồng bộ. Bề mặt chọn sơn tĩnh điện màu ghi, đen hoặc phủ vân gỗ theo tông nội thất.",
    highlights: [
      "Hệ nhôm Owin chính hãng, thanh profile dày, chịu lực tốt",
      "Kính cường lực an toàn, tuỳ chọn kính trắng hoặc kính mờ",
      "Sơn tĩnh điện và phủ vân gỗ, bền màu ngoài trời",
      "Lắp khoá vân tay, khoá thẻ từ theo yêu cầu",
    ],
    cover: g("cua-chinh-van-go-sang-trong"),
    gallery: [
      g("cua-chinh-van-go-sang-trong"),
      g("cua-bon-canh-van-go-sanh-da"),
      g("cua-chinh-xam-sanh-da"),
      g("cua-chinh-van-go-do"),
      g("cua-bon-canh-nhom-xam-hoa-van"),
      g("khoa-van-tay-hoa-van-luc-giac"),
      g("cua-nhom-xam-hai-canh"),
      g("khoa-van-tay-tay-nam-ma-vang"),
      g("tay-nam-cua-nhom-noi-that"),
      g("khoa-van-tay-cua-nhom"),
      g("cua-nhom-van-go-hai-canh"),
    ],
  },
  {
    slug: "cua-so-cua-lua-kinh",
    name: "Cửa sổ & cửa lùa kính lớn",
    summary: "Vách kính lớn, cửa lùa ban công đón trọn ánh sáng và tầm nhìn.",
    description:
      "Những khoảng kính lớn giúp nhà sáng và thoáng hơn hẳn. Xưởng nhận thi công cửa lùa nhiều cánh cho ban công, phòng khách và cửa sổ mở quay, mở hất cho phòng ngủ. Ray trượt êm, gioăng kín khít nên hạn chế bụi và tiếng ồn.",
    highlights: [
      "Cửa lùa nhiều cánh, ray trượt êm, chịu tải trọng kính lớn",
      "Gioăng cao su kín khít, chống bụi và giảm ồn",
      "Cửa sổ mở quay, mở hất, mở trượt theo nhu cầu từng phòng",
      "Đo đạc tại công trình, khớp chính xác với ô chờ xây dựng",
    ],
    cover: g("cua-lua-ban-cong-kinh-lon"),
    gallery: [
      g("cua-lua-ban-cong-kinh-lon"),
      g("cua-nhom-lua-kinh-lon"),
      g("cua-so-nhom-tuong-da"),
      g("nha-pho-cua-nhom-kinh"),
    ],
  },
  {
    slug: "tu-bep-inox-canh-kinh",
    name: "Tủ bếp inox cánh kính",
    summary: "Khung inox không gỉ, cánh kính sơn màu, chống ẩm và dễ lau chùi.",
    description:
      "Tủ bếp khung inox kết hợp cánh kính sơn màu là lựa chọn hợp với khí hậu ẩm miền Bắc: không mối mọt, không phồng rộp chân tủ, lau chùi nhanh. Xưởng nhận đóng trọn bộ tủ trên, tủ dưới, đảo bếp và tủ kho theo kích thước thực tế từng căn.",
    highlights: [
      "Khung inox 304 không gỉ, chịu ẩm tốt hơn gỗ công nghiệp",
      "Cánh kính sơn màu, bề mặt phẳng mịn, dễ vệ sinh",
      "Ray trượt và bản lề giảm chấn, đóng mở êm",
      "Thiết kế theo mặt bằng thật, tận dụng tối đa diện tích",
    ],
    cover: g("tu-bep-den-cao-cap"),
    gallery: [
      g("tu-bep-den-cao-cap"),
      g("tu-bep-den-dao-bep"),
      g("tu-bep-canh-kinh-trang"),
      g("noi-that-bep-cao-cap"),
    ],
  },
  {
    slug: "cau-thang-kinh",
    name: "Cầu thang & lan can kính",
    summary: "Kính cường lực kết hợp trụ inox, tay vịn gỗ hoặc inox mờ.",
    description:
      "Lan can kính giúp giếng thang sáng và rộng hơn so với lan can sắt truyền thống. Kính cường lực dày, liên kết bằng chân nhện inox hoặc hệ kẹp chữ U, tay vịn gỗ tự nhiên hoặc inox xước tuỳ phong cách nội thất.",
    highlights: [
      "Kính cường lực dày, chịu lực va đập theo tiêu chuẩn",
      "Chân nhện inox hoặc hệ kẹp chữ U tuỳ kết cấu thang",
      "Tay vịn gỗ tự nhiên hoặc inox xước mờ",
      "Khảo sát tại công trình trước khi cắt kính",
    ],
    // TODO: bổ sung ảnh cầu thang kính thực tế của xưởng
    cover: g("noi-that-phong-khach"),
    gallery: [g("noi-that-phong-khach"), g("biet-thu-tan-co-dien")],
  },
];

export const getCategory = (slug: string) =>
  productCategories.find((c) => c.slug === slug);

export type ProductCategory = {
  slug: string;
  name: string;
  /** Câu mô tả ngắn hiển thị trên thẻ danh mục */
  summary: string;
  /** Đoạn mô tả dài cho trang sản phẩm */
  description: string;
  /** Các đặc điểm kỹ thuật / ưu điểm nổi bật */
  highlights: string[];
  cover: string;
  gallery: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  image: string;
  /** Tỉ lệ khung ảnh để lưới masonry giữ đúng bố cục khi chưa tải xong */
  orientation: "portrait" | "landscape";
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

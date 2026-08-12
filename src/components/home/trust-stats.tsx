import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";

/**
 * Các cam kết của xưởng.
 * TODO: chủ xưởng bổ sung số liệu thật (số năm nghề, số công trình) nếu muốn hiển thị.
 */
const commitments = [
  {
    title: "Đo tận nơi",
    description:
      "Thợ xuống công trình đo ô chờ và kiểm tra kết cấu trước khi báo giá. Miễn phí trong khu vực Thái Bình.",
  },
  {
    title: "Nhôm Owin chính hãng",
    description:
      "Dùng đúng hệ nhôm cam kết, có nguồn gốc rõ ràng. Kính cường lực đạt chuẩn an toàn.",
  },
  {
    title: "Báo giá rõ ràng",
    description:
      "Bóc tách theo m², ghi rõ hệ nhôm, độ dày kính và phụ kiện. Chốt xong mới sản xuất.",
  },
  {
    title: "Bảo hành sau lắp",
    description:
      "Bảo hành khung và phụ kiện theo cam kết. Có vấn đề chỉ cần gọi, xưởng cử thợ xuống.",
  },
];

export function TrustStats() {
  return (
    <section className="border-y border-mist bg-frost">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-pewter uppercase">
            Cam kết
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Làm nghề bằng chữ tín
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item, i) => (
            <RevealItem key={item.title}>
              <div className="border-t border-charcoal pt-5">
                <span className="text-[13px] sm:text-[12px] font-semibold tracking-[0.2em] text-pewter">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

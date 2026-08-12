import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { ContactCta } from "@/components/home/contact-cta";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Quy trình",
  description:
    "Sáu bước làm việc của Chức Window: tư vấn, khảo sát, báo giá, gia công, lắp đặt và bảo hành.",
};

/** Những câu khách hay hỏi khi gọi tới xưởng */
const faqs = [
  {
    question: "Báo giá tính theo cách nào?",
    answer:
      "Tính theo mét vuông của từng hạng mục, cộng phụ kiện đi kèm. Báo giá ghi rõ hệ nhôm, độ dày kính và loại phụ kiện để khách đối chiếu.",
  },
  {
    question: "Đo đạc có mất phí không?",
    answer:
      "Miễn phí đo đạc và tư vấn trong khu vực Thái Bình. Ngoài khu vực, gọi trước để xưởng sắp lịch.",
  },
  {
    question: "Bao lâu thì lắp xong?",
    answer:
      "Tuỳ khối lượng. Hạng mục lẻ như một bộ cửa thường vài ngày; trọn gói cả nhà thì xưởng hẹn lịch cụ thể sau khi chốt số đo.",
  },
  {
    question: "Có nhận sửa chữa hàng cũ không?",
    answer:
      "Có. Nhận thay gioăng, chỉnh cánh xệ, thay ray trượt và thay kính vỡ cho cửa nhôm kính đã dùng lâu.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quy trình"
        title="Làm việc theo từng bước rõ ràng"
        description="Từ lúc khách gọi tới lúc bàn giao, mỗi khâu đều có người chịu trách nhiệm cụ thể."
      />

      <ProcessTimeline />

      <section className="mx-auto max-w-4xl px-5 pb-24 lg:px-10 lg:pb-32">
        <Reveal>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
            Khách hay hỏi
          </h2>
        </Reveal>
        <RevealStagger className="mt-10">
          {faqs.map((faq) => (
            <RevealItem key={faq.question}>
              <details className="group border-b border-mist py-6">
                <summary className="flex cursor-pointer items-start justify-between gap-6 font-display text-lg font-semibold tracking-tight marker:content-none">
                  {faq.question}
                  <span className="mt-1 shrink-0 text-pewter transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-graphite">
                  {faq.answer}
                </p>
              </details>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      <ContactCta />
    </>
  );
}

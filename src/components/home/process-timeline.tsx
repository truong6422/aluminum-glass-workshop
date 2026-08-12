import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { FadeImage } from "@/components/ui/fade-image";
import { processSteps } from "@/data/projects";

/** Quy trình 6 bước, kèm ảnh chi tiết khoá vân tay làm điểm nhìn */
export function ProcessTimeline() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-pewter uppercase">
              Quy trình
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
              Sáu bước, không bước nào bỏ qua
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-graphite">
              Cách làm việc rõ ràng giúp khách biết trước từng khâu và không phát sinh
              chi phí ngoài dự tính.
            </p>
          </Reveal>

          {/* Hiển thị ở mọi khổ màn hình: nếu ẩn bằng CSS thì trình duyệt vẫn tải ảnh */}
          <Reveal delay={0.15} className="mt-10">
            <FadeImage
              src="/gallery/khoa-van-tay-cua-nhom.jpg"
              alt="Khoá vân tay lắp trên cánh cửa nhôm phủ vân gỗ"
              width={900}
              height={1200}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="h-[380px] w-full object-cover lg:h-[420px]"
              wrapperClassName="w-full"
            />
          </Reveal>
        </div>

        <RevealStagger className="space-y-0">
          {processSteps.map((step) => (
            <RevealItem key={step.index}>
              <div className="group flex gap-6 border-b border-mist py-7 transition-colors hover:border-charcoal">
                <span className="font-display text-sm font-bold text-pewter transition-colors group-hover:text-glass">
                  {step.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite">
                    {step.description}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

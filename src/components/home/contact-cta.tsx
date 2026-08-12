import { FadeImage } from "@/components/ui/fade-image";
import { Reveal } from "@/components/motion/reveal";
import { siteInfo } from "@/data/site-info";
import { telHref } from "@/lib/utils";

/** Khối kêu gọi liên hệ, đặt trước footer */
export function ContactCta() {
  return (
    <section className="relative overflow-hidden">
      <FadeImage
        src="/gallery/cua-lua-ban-cong-kinh-lon.jpg"
        alt="Cửa lùa kính lớn nhìn ra ban công"
        fill
        sizes="100vw"
        className="object-cover"
        wrapperClassName="absolute inset-0 -z-10"
      />
      <div className="absolute inset-0 -z-10 bg-ink/72" />

      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-glass-soft uppercase">
            Liên hệ
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            Gửi kích thước, nhận báo giá trong ngày
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist">
            Chụp ảnh ô cửa hoặc bản vẽ rồi gửi qua Zalo, xưởng báo giá sơ bộ ngay.
            Cần chính xác hơn thì hẹn lịch, thợ xuống đo tận nơi.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={telHref(siteInfo.phone)}
              className="bg-porcelain px-8 py-4 text-sm font-semibold tracking-wide text-charcoal transition-colors hover:bg-white"
            >
              Gọi {siteInfo.phoneDisplay}
            </a>
            <a
              href={siteInfo.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-porcelain/60 px-8 py-4 text-sm font-medium tracking-wide text-porcelain transition-colors hover:bg-porcelain/10"
            >
              Nhắn Zalo
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

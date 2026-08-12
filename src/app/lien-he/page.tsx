import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { FadeImage } from "@/components/ui/fade-image";
import { Reveal } from "@/components/motion/reveal";
import { siteInfo } from "@/data/site-info";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: `Liên hệ Chức Window — ${siteInfo.phoneDisplay}. Nhận đo đạc, báo giá nhôm kính tại ${siteInfo.area}.`,
};

const channels = [
  {
    label: "Hotline",
    value: siteInfo.phoneDisplay,
    href: telHref(siteInfo.phone),
    note: "Gọi trực tiếp, nhanh nhất",
  },
  {
    label: "Zalo",
    value: siteInfo.phoneDisplay,
    href: siteInfo.zalo,
    note: "Gửi ảnh ô cửa để báo giá sơ bộ",
  },
  {
    label: "Facebook",
    value: "Chức Window",
    href: siteInfo.facebook,
    note: "Xem công trình mới cập nhật",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Liên hệ"
        title="Gọi hoặc nhắn, xưởng trả lời ngay"
        description="Cách nhanh nhất là chụp ảnh ô cửa hoặc bản vẽ rồi gửi qua Zalo kèm kích thước ước lượng."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:pb-32">
        <div>
          <Reveal>
            <ul className="divide-y divide-mist border-y border-mist">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <div>
                      <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.2em] text-pewter uppercase">
                        {channel.label}
                      </p>
                      <p className="mt-2 font-display text-xl font-semibold tracking-tight">
                        {channel.value}
                      </p>
                      <p className="mt-1 text-sm text-graphite">{channel.note}</p>
                    </div>
                    <span className="text-pewter transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 space-y-4 text-sm text-graphite">
            <div>
              <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.2em] text-pewter uppercase">
                Khu vực nhận thi công
              </p>
              {/* TODO: bổ sung địa chỉ xưởng chi tiết khi chủ xưởng xác nhận */}
              <p className="mt-2">{siteInfo.area} và các khu vực lân cận</p>
            </div>
            <div>
              <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.2em] text-pewter uppercase">
                Giờ làm việc
              </p>
              <p className="mt-2">{siteInfo.workingHours}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <FadeImage
            src="/gallery/cua-bon-canh-van-go-sanh-da.jpg"
            alt="Bộ cửa chính 4 cánh phủ vân gỗ tại sảnh đá"
            width={1000}
            height={1330}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-[420px] w-full object-cover lg:h-[620px]"
            wrapperClassName="w-full"
          />
        </Reveal>
      </section>
    </>
  );
}

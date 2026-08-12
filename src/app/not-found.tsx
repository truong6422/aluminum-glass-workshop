import Link from "next/link";
import { siteInfo } from "@/data/site-info";
import { telHref } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-5 pt-28 pb-20 lg:pt-40 lg:px-10">
      <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-pewter uppercase">
        Lỗi 404
      </p>
      <h1 className="mt-5 font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">
        Không tìm thấy trang này
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-graphite sm:text-lg">
        Đường dẫn có thể đã đổi hoặc bạn gõ nhầm địa chỉ. Bạn xem công trình đã thi
        công hoặc gọi thẳng cho xưởng để được tư vấn nhanh.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/du-an"
          className="bg-charcoal px-7 py-3.5 text-sm font-semibold tracking-wide text-porcelain transition-colors hover:bg-graphite"
        >
          Xem công trình
        </Link>
        <a
          href={telHref(siteInfo.phone)}
          className="border border-charcoal px-7 py-3.5 text-sm font-medium tracking-wide transition-colors hover:bg-mist"
        >
          Gọi {siteInfo.phoneDisplay}
        </a>
      </div>

      <nav className="mt-14 border-t border-mist pt-7">
        <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.2em] text-pewter uppercase">
          Có thể bạn cần
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <Link href="/san-pham" className="link-underline inline-block py-1.5 text-sm">
              Sản phẩm
            </Link>
          </li>
          <li>
            <Link href="/quy-trinh" className="link-underline inline-block py-1.5 text-sm">
              Quy trình làm việc
            </Link>
          </li>
          <li>
            <Link href="/lien-he" className="link-underline inline-block py-1.5 text-sm">
              Liên hệ
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

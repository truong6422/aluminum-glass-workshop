import type { Metadata } from "next";
import { Manrope, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactDock } from "@/components/layout/contact-dock";
import { siteInfo } from "@/data/site-info";

// Manrope: sans hình học, nét khoẻ — hợp với tiêu đề mang chất công nghiệp
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

// Be Vietnam Pro: thiết kế cho tiếng Việt, dấu cân đối ở cỡ chữ nhỏ
const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nhomkinh.truonglb.cloud"),
  title: {
    default: "Chức Window — Nhôm kính cao cấp tại Thái Bình",
    template: "%s | Chức Window",
  },
  description: siteInfo.description,
  openGraph: {
    title: "Chức Window — Nhôm Owin · Tủ bếp inox cánh kính · Cầu thang kính",
    description: siteInfo.description,
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${manrope.variable} ${beVietnam.variable} h-full antialiased`}
    >
      {/* Đệm đáy chừa chỗ cho thanh gọi nhanh cố định, nếu không nó che mất chân trang */}
      <body className="flex min-h-full flex-col pb-14 sm:pb-0">
        {/*
          Hiệu ứng hiện dần được Motion ghi sẵn opacity:0 vào HTML từ máy chủ.
          Nếu JavaScript chưa chạy (mạng chậm, lỗi script) thì trang sẽ gần như trắng,
          nên khi không có JavaScript ta buộc mọi khối hiển thị lại.
        */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <a
          href="#noi-dung"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-charcoal focus:px-5 focus:py-3 focus:text-sm focus:text-porcelain"
        >
          Bỏ qua menu, tới nội dung chính
        </a>

        <SmoothScrollProvider>
          <SiteHeader />
          <main id="noi-dung" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <ContactDock />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

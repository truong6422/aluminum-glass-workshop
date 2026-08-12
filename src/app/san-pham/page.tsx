import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { FadeImage } from "@/components/ui/fade-image";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { productCategories } from "@/data/product-categories";

export const metadata: Metadata = {
  title: "Sản phẩm",
  description:
    "Cửa đi nhôm Owin, cửa sổ và cửa lùa kính lớn, tủ bếp inox cánh kính, cầu thang và lan can kính.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sản phẩm"
        title="Hạng mục xưởng nhận làm"
        description="Toàn bộ hạng mục đều gia công tại xưởng theo số đo thực tế của từng công trình, lắp đặt và bảo hành trực tiếp."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-10 lg:pb-32">
        <RevealStagger className="space-y-20 lg:space-y-28">
          {productCategories.map((category, i) => (
            <RevealItem key={category.slug}>
              <article
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
                }`}
              >
                <figure>
                  <Link href={`/san-pham/${category.slug}`} className="group block">
                    <FadeImage
                      src={category.cover}
                      alt={category.name}
                      width={1400}
                      height={1100}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-[320px] w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] sm:h-[440px]"
                      wrapperClassName="w-full"
                    />
                  </Link>
                </figure>

                <div>
                  <span className="text-[13px] sm:text-[12px] font-semibold tracking-[0.2em] text-pewter">
                    0{i + 1}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                    {category.name}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-graphite">
                    {category.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {category.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm text-graphite">
                        <span className="mt-2 h-px w-4 shrink-0 bg-steel" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/san-pham/${category.slug}`}
                    className="link-underline mt-8 inline-block py-3 text-sm font-semibold tracking-wide"
                  >
                    Xem ảnh chi tiết →
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>
    </>
  );
}

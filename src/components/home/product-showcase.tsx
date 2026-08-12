import Link from "next/link";
import { FadeImage } from "@/components/ui/fade-image";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { productCategories } from "@/data/product-categories";

/** Bốn nhóm sản phẩm chính, thẻ ảnh phóng nhẹ khi rê chuột */
export function ProductShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-pewter uppercase">
          Sản phẩm
        </p>
        <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
          Bốn nhóm hạng mục xưởng làm hằng ngày
        </h2>
        <p className="mt-5 text-base leading-relaxed text-graphite">
          Mỗi hạng mục đều được đo tại công trình, gia công tại xưởng rồi mới mang
          đi lắp. Không dùng hàng có sẵn cắt cho vừa.
        </p>
      </Reveal>

      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2">
        {productCategories.map((category) => (
          <RevealItem key={category.slug}>
            <Link href={`/san-pham/${category.slug}`} className="group block">
              {/*
                Khung cao đều nhau: ảnh gốc phần lớn chụp dọc, ô ngang quá dẹt
                sẽ cắt mất phần trên và dưới của bộ cửa.
              */}
              <FadeImage
                src={category.cover}
                alt={category.name}
                width={1400}
                height={1400}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="h-[380px] w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] sm:h-[520px]"
                wrapperClassName="w-full"
              />
              <div className="mt-5">
                {/* Mũi tên đi liền tiêu đề: tách sang mép phải thì trên màn hẹp nó
                    lơ lửng cách xa chữ, trông như không thuộc về thẻ nào */}
                <h3 className="flex items-baseline gap-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {category.name}
                  <span className="text-pewter transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite">
                  {category.summary}
                </p>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}

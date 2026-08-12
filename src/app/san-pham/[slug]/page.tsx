import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productCategories, getCategory } from "@/data/product-categories";
import { FadeImage } from "@/components/ui/fade-image";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { siteInfo } from "@/data/site-info";
import { telHref } from "@/lib/utils";

export function generateStaticParams() {
  return productCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/san-pham/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Không tìm thấy sản phẩm" };

  return {
    title: category.name,
    description: category.summary,
    openGraph: { images: [category.cover] },
  };
}

export default async function CategoryPage({ params }: PageProps<"/san-pham/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const others = productCategories.filter((c) => c.slug !== slug);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-16 lg:px-10 lg:pt-40">
      <nav className="flex items-center gap-2.5 text-[13px] tracking-[0.18em] text-pewter uppercase sm:text-[11px]">
        <Link href="/" className="py-3 transition-colors hover:text-charcoal">
          Trang chủ
        </Link>
        <span className="text-pewter">/</span>
        <Link href="/san-pham" className="py-3 transition-colors hover:text-charcoal">
          Sản phẩm
        </Link>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
        <div>
          <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl">
            <SplitText text={category.name} />
          </h1>
          <Reveal delay={0.3} className="mt-6">
            <p className="max-w-2xl text-base leading-relaxed text-graphite sm:text-lg">
              {category.description}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.4} className="lg:pt-4">
          <ul className="space-y-3 border-t border-charcoal pt-6">
            {category.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-graphite">
                <span className="mt-2 h-px w-4 shrink-0 bg-steel" />
                {h}
              </li>
            ))}
          </ul>
          <a
            href={telHref(siteInfo.phone)}
            className="mt-8 inline-block bg-charcoal px-7 py-3.5 text-sm font-semibold tracking-wide text-porcelain transition-colors hover:bg-graphite"
          >
            Gọi tư vấn {siteInfo.phoneDisplay}
          </a>
        </Reveal>
      </div>

      <RevealStagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.gallery.map((src, i) => (
          <RevealItem key={src} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
            <FadeImage
              src={src}
              alt={`${category.name} — ảnh ${i + 1}`}
              width={1200}
              height={1600}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={`w-full object-cover ${
                i === 0 ? "h-[380px] lg:h-[780px]" : "h-[300px] lg:h-[380px]"
              }`}
              wrapperClassName="w-full"
            />
          </RevealItem>
        ))}
      </RevealStagger>

      <section className="mt-24">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Hạng mục khác
        </h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {others.map((other) => (
            <Link key={other.slug} href={`/san-pham/${other.slug}`} className="group">
              <FadeImage
                src={other.cover}
                alt={other.name}
                width={800}
                height={600}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="h-[220px] w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                wrapperClassName="w-full"
              />
              <p className="mt-3 font-display text-base font-semibold tracking-tight">
                {other.name}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Đầu trang dùng chung cho các trang con */
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-7xl px-5 pt-28 pb-10 lg:px-10 lg:pt-44 lg:pb-20">
      <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.24em] text-pewter uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl">
        <SplitText text={title} delay={0.1} />
      </h1>
      {description && (
        <Reveal delay={0.35} className="mt-6 max-w-2xl">
          <p className="text-base leading-relaxed text-graphite sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </header>
  );
}

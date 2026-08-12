import Link from "next/link";
import { navLinks, siteInfo } from "@/data/site-info";
import { productCategories } from "@/data/product-categories";
import { telHref } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="mt-14 bg-charcoal text-porcelain sm:mt-24">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl font-extrabold tracking-[0.14em] uppercase">
              Chức Window
            </p>
            <p className="mt-1 text-sm tracking-wide text-aluminium">
              {siteInfo.legalName}
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-aluminium">
              {siteInfo.description}
            </p>
          </div>

          <div>
            <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.18em] text-steel uppercase">
              Sản phẩm
            </p>
            <ul className="mt-5 space-y-3">
              {productCategories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/san-pham/${c.slug}`}
                    className="link-underline inline-block py-3 text-sm text-aluminium transition-colors hover:text-porcelain"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[13px] sm:text-[12px] font-semibold tracking-[0.18em] text-steel uppercase">
              Liên hệ
            </p>
            <ul className="mt-5 space-y-3 text-sm text-aluminium">
              <li>
                <a
                  href={telHref(siteInfo.phone)}
                  className="link-underline inline-block py-2.5 text-base font-medium text-porcelain"
                >
                  {siteInfo.phoneDisplay}
                </a>
              </li>
              <li>Khu vực: {siteInfo.area}</li>
              <li>{siteInfo.workingHours}</li>
              <li>
                <a
                  href={siteInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-block py-3 transition-colors hover:text-porcelain"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-graphite pt-7 text-[13px] text-steel sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-xs">
          <p>© {new Date().getFullYear()} Chức Window. Nhôm kính Thái Bình.</p>
          <nav className="flex flex-wrap gap-5">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-block py-3 hover:text-aluminium"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

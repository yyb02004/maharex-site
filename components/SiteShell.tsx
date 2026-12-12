import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { MobileMenu } from "@/components/MobileMenu";
import { Locale, aboutMenu, copy, nav, products, qualityMenu } from "@/lib/site-data";

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const c = copy[locale];
  const productMenu = products.map((product) => [product[locale].name, product.slug] as const);
  const submenus: Record<string, readonly (readonly [string, string])[]> = {
    [`/${locale}/about`]: aboutMenu,
    [`/${locale}/products`]: productMenu,
    [`/${locale}/engineering`]: qualityMenu
  };

  return (
    <div id="top" className="site-shell min-h-screen bg-[#f5f6f7] text-graphite">
      <a href="#site-main" className="sr-only z-[60] bg-white p-4 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">본문 바로가기</a>
      <header className="site-header">
        <div className="container">
          <Link href={`/${locale}`} className="site-logo" aria-label="마하렉스 홈">
            <Image src="/maharex-logo-transparent.png" alt="마하렉스" width={178} height={94} preload sizes="110px" className="h-full w-auto" />
          </Link>
          <nav className="desktop-menu" aria-label="주 메뉴">
            {nav[locale].map(([label, href]) => (
              <div key={href} className="menu-item">
                <Link href={href.endsWith("/about") ? `${href}/ceo` : href}>
                  {label}{submenus[href] && <ChevronDown size={15} aria-hidden />}
                </Link>
                {submenus[href] && (
                  <div className="menu-panel">
                    {submenus[href].map(([title, slug]) => (
                      <Link key={title} href={slug ? `${href}/${slug}` : href} className="dropdown-link">{title}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-4 lg:gap-7">
            <a href="/maharex-catalog.pdf" className="hidden min-h-11 items-center gap-2 text-[15px] font-semibold hover:text-signal sm:inline-flex" download>
              카탈로그<Download size={17} aria-hidden />
            </a>
            <Link href={`/${locale}/contact`} className="header-contact">{c.rfq}<ArrowUpRight size={18} aria-hidden /></Link>
            <MobileMenu locale={locale} aboutMenu={aboutMenu} productMenu={productMenu} qualityMenu={qualityMenu} />
          </div>
        </div>
      </header>

      <main id="site-main">{children}</main>

      <footer className="bg-[#13191e] pb-8 pt-12 text-white md:pt-16">
        <div className="container grid items-start gap-8 text-sm leading-7 text-white/70 md:grid-cols-[1fr_1fr_auto]">
          <div>
            <Image src="/maharex-logo-transparent.png" alt="마하렉스" width={170} height={90} sizes="110px" className="h-12 w-auto brightness-0 invert" />
            <p className="mt-4">㈜마하렉스<span className="mx-3 text-white/30">|</span>사업자등록번호 125-81-78072</p>
            <p>경기도 안성시 양성면 한내로 534</p>
          </div>
          <div>
            <a href="tel:0316735888" className="inline-block text-2xl font-semibold text-white hover:underline">031-673-5888</a>
            <p className="mt-4">Fax. 031-673-5288</p>
            <a href="mailto:maharex@naver.com" className="inline-block hover:text-white">maharex@naver.com</a>
          </div>
          <div className="flex flex-wrap gap-x-6 md:grid">
            <Link href={`/${locale}/products`} className="hover:text-white">제품소개</Link>
            <Link href={`/${locale}/contact`} className="hover:text-white">{c.rfq}</Link>
            <Link href={`/${locale}/about/location`} className="hover:text-white">오시는 길</Link>
            <Link href={`/${locale}/privacy`} className="font-bold text-white">개인정보처리방침</Link>
          </div>
        </div>
        <div className="container mt-8 flex flex-wrap justify-between gap-x-4 border-t border-white/15 pt-5 text-sm text-white/60">
          <p>© Maharex. All Rights Reserved.</p>
          <Link href={`/${locale}/admin/rfq`} className="hover:text-white" title="관리자">www.maharex.com</Link>
        </div>
      </footer>
    </div>
  );
}

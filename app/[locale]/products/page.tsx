import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { processes, products } from "@/lib/site-data";
import { dryerSelectionGuide } from "@/lib/rotary-dryer-data";

export const metadata: Metadata = {
  title: "제품",
  description: "반응기, 진공 건조기, 로터리 드라이어, Nutsche Filter, 분쇄기 등 마하렉스의 주요 공정 장비를 확인하세요.",
  alternates: { canonical: "/ko/products" }
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ process?: string }> }) {
  const query = await searchParams;
  const active = processes.find((item) => item.key === query.process);
  const items = products.filter(({ slug }) => !active || active.products.some((key) => key === slug));

  return (
    <section className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="container">
        <p className="section-tag">PRODUCTS</p>
        <h1 className="mt-3 text-3xl font-black md:text-5xl">제품소개</h1>
        <p className="mt-5 text-base leading-7 text-steel md:text-lg">원료의 특성과 처리량, 온도·압력, 세척 조건에 맞춰 공정 장비를 설계하고 제작합니다.</p>
        <nav aria-label="제품 분류" className="mb-8 mt-7 flex flex-wrap justify-between gap-x-2 border-b border-black/15 sm:mb-10 sm:mt-10 sm:justify-start sm:gap-x-10">
          {[{ key: "", label: "전체" }, ...processes].map(({key, label}) => (
            <Link key={key} href={key ? `/ko/products?process=${key}` : "/ko/products"}
              aria-current={(active?.key ?? "") === key ? "page" : undefined}
              className="inline-flex min-h-12 items-center border-b-2 border-transparent text-sm font-semibold text-steel hover:text-graphite aria-[current=page]:border-signal aria-[current=page]:text-graphite sm:min-h-14 sm:text-lg">
              {label}
            </Link>
          ))}
        </nav>
        {active?.key === "drying" && (
          <section className="mb-10">
            <h2 className="mb-5 text-xl font-bold">건조기 형식별 선택 기준</h2>
            <dl className="grid gap-5 md:grid-cols-3 md:gap-8">
              {dryerSelectionGuide.map((type) => (
                <div key={type.name} className="border-l-2 border-signal pl-4">
                  <dt className="font-bold">{type.name}</dt>
                  <dd className="mt-2 text-[15px] leading-6 text-steel">{type.description}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <div className={items.length === 2 ? "grid gap-8 md:grid-cols-2" : "product-grid"}>
          {items.map((product) => <ProductCard key={product.slug} product={product} locale="ko" />)}
        </div>
      </div>
    </section>
  );
}

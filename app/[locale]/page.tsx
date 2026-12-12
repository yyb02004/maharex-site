import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { ProcessIllustration } from "@/components/ProcessIllustration";
import { ProductCard } from "@/components/ProductCard";
import { industries, processes, processSteps, products, references } from "@/lib/site-data";

export const metadata: Metadata = {
  alternates: { canonical: "/ko" }
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <nav id="processes" aria-label="공정별 제품" className="process-nav">
        <div className="container">
          {processes.map((process) => (
            <Link key={process.key} href={process.products.length === 1 ? `/ko/products/${process.products[0]}` : `/ko/products?process=${process.key}`}>
              <ProcessIllustration name={process.key} />
              <span><strong lang="en">{process.name}</strong><span>{process.label}</span></span>
              <ArrowUpRight size={20} aria-hidden />
            </Link>
          ))}
        </div>
      </nav>

      <section className="home-band bg-[#f4f5f6]">
        <div className="container">
          <div className="band-heading">
            <div>
              <p className="section-tag">PRODUCTS</p>
              <h2>주요 제품</h2>
            </div>
            <Link href="/ko/products" className="text-link">전체 제품 보기<ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.slug} product={product} locale="ko" />)}
            <div className="product-contact">
              <p className="section-tag">CONTACT</p>
              <h3>어떤 장비를<br />찾고 계신가요?</h3>
              <p>원료 특성과 공정 조건에 맞는 설비를 함께 검토합니다.</p>
              <Link className="text-link" href="/ko/contact">제작·견적 문의<ArrowUpRight size={19} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-band bg-graphite text-white">
        <div className="container">
          <div className="band-heading">
            <div>
              <p className="section-tag">MANUFACTURING PROCESS</p>
              <h2>설계부터 납품까지</h2>
            </div>
            <Link className="text-link" href="/ko/engineering">품질관리<ArrowRight size={18} aria-hidden /></Link>
          </div>
          <ol className="production-steps">
            {processSteps.ko.map(([number, title, text]) => (
              <li key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-band bg-white">
        <div className="container grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="section-tag">PROJECTS</p>
            <h2>주요 납품실적</h2>
            <p className="mt-6 max-w-sm text-base leading-8 text-steel">{industries.ko.join(" · ")}</p>
            <Link href="/ko/references" className="text-link mt-5">납품실적 전체 보기<ArrowRight size={18} aria-hidden /></Link>
          </div>
          <dl className="border-t-2 border-graphite">
            {references.ko.map(([company, equipment]) => (
              <div key={company} className="grid items-center gap-1 border-b border-black/10 py-5 sm:grid-cols-2 sm:gap-6">
                <dt className="text-lg font-bold">{company}</dt>
                <dd className="text-base text-steel">{equipment}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

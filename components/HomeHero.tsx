"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { productImages } from "@/lib/site-data";

const slides = [
  {
    image: productImages.factoryCard,
    alt: "마하렉스 안성 공장 전경",
    eyebrow: "MAHAREX PROCESS EQUIPMENT",
    title: "마하렉스",
    lines: ["반응·건조·여과·분쇄 공정에 맞춘", "산업용 장비를 설계하고 제작합니다."],
    link: "/ko/products",
    action: "제품 둘러보기"
  },
  {
    image: productImages.trayDryerOpen,
    alt: "마하렉스 트레이 진공 건조기 내부",
    eyebrow: "VACUUM DRYING SYSTEMS",
    title: "진공 건조 설비",
    lines: ["트레이형부터 수평형, 코니컬까지", "원료에 맞는 건조 방식을 비교해 보세요."],
    link: "/ko/products?process=drying",
    action: "건조기 비교하기"
  },
  {
    image: productImages.reactor,
    alt: "마하렉스 반응기와 제어반",
    eyebrow: "REACTOR SYSTEMS",
    title: "반응 설비",
    lines: ["파일럿 설비부터 생산용 반응기까지", "원료와 운전 조건에 맞춰 설계합니다."],
    link: "/ko/products/reactors",
    action: "반응기 보기"
  }
];

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const shift = (by: number) => setIndex((current) => (current + by + slides.length) % slides.length);

  return (
    <section className="showcase" aria-label="마하렉스 주요 소개" aria-roledescription="슬라이드">
      <div className="showcase-media" data-slide={index}>
        {slides.map(({ image, alt }, i) => (
          <Image key={image} src={image} alt={i === index ? alt : ""} fill preload={i === 0} unoptimized={image === productImages.factoryCard} sizes="(max-width: 767px) 760px, 100vw"
            className={i === index ? "is-shown" : ""} />
        ))}
      </div>
      <div className="container showcase-layout">
        <div className="showcase-copy" aria-live="polite" aria-atomic="true">
          <p className="section-tag" lang="en">{slide.eyebrow}</p>
          <h1 className={index ? "alternate-title" : ""}>{slide.title}<span aria-hidden="true" /></h1>
          <p className="showcase-body">{slide.lines[0]}<br />{slide.lines[1]}</p>
          <Link className="primary-link" href={slide.link}>{slide.action}<ArrowRight size={21} aria-hidden /></Link>
        </div>
        <div className="showcase-base">
          <div className="slide-controls">
            <button type="button" onClick={() => shift(-1)} aria-label="이전 슬라이드" title="이전 슬라이드"><ArrowLeft size={20} aria-hidden /></button>
            <button type="button" onClick={() => shift(1)} aria-label="다음 슬라이드" title="다음 슬라이드"><ArrowRight size={20} aria-hidden /></button>
            <span className="slide-current">{String(index + 1).padStart(2, "0")}</span>
            <span className="slide-rail" aria-hidden="true"><span style={{width: `${100 * (index + 1) / slides.length}%`}} /></span>
            <span className="slide-total">{String(slides.length).padStart(2, "0")}</span>
          </div>
          <a href="#processes" className="scroll-link" aria-label="공정별 제품으로 이동"><span lang="en">SCROLL</span><ArrowDown size={17} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}

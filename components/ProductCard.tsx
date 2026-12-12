import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale, products } from "@/lib/site-data";

type Product = (typeof products)[number];

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const p = product[locale];
  return (
    <Link href={`/${locale}/products/${product.slug}`} className="group block">
      <div className="relative grid aspect-[3/2] place-items-center overflow-hidden bg-[#e4e9eb]">
        {product.slug === "mills" ? (
          <Image src={product.image} alt="제트밀" width={415} height={300} unoptimized className="absolute h-full w-full object-scale-down" />
        ) : (
          <Image src={product.image} alt={product.slug === "rotary-dryers" ? "수평형 로터리 드라이어" : p.name} fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]" />
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-steel">{p.category}</p>
          <h3 className="mt-1 text-2xl font-bold group-hover:text-signal">{p.name}</h3>
        </div>
        <ArrowUpRight size={23} className="mt-1 shrink-0 group-hover:text-signal" aria-hidden />
      </div>
      <p className="mt-3 text-[15px] leading-6 text-steel">{p.summary}</p>
    </Link>
  );
}

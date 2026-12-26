import Image from "next/image";
import Link from "next/link";
import { CartPill } from "@/components/AddToBag";
import { inr } from "@/lib/format";
import { products, type Product } from "@/lib/products";

type Piece = { src: string; w: number; h: number; left: number; width: number; rotate?: number; front?: boolean };

/** How each product stands in its card: its height, and what lies beside it (all in %). */
const SCENE: Record<string, { height: number; pieces: Piece[] }> = {
  "seabuckthorn-ashwagandha-juice": { height: 100, pieces: [{ src: "cluster", w: 634, h: 360, left: 9, width: 35 }] },
  "shilajit-drops": {
    height: 84,
    pieces: [
      { src: "drop1", w: 262, h: 260, left: 67, width: 12, front: true },
      { src: "drop1", w: 262, h: 260, left: 25, width: 7, rotate: 60 },
    ],
  },
  "shilajit-gummies": {
    height: 64,
    pieces: [
      { src: "gummy1", w: 301, h: 300, left: 73, width: 15, rotate: 22, front: true },
      { src: "gummy3", w: 317, h: 300, left: 12, width: 12, rotate: -14, front: true },
    ],
  },
  "hair-oil": {
    height: 86,
    pieces: [
      { src: "leaf", w: 286, h: 420, left: 20, width: 17, rotate: -52 },
      { src: "leaf", w: 286, h: 420, left: 63, width: 14, rotate: 24 },
    ],
  },
};

export function ProductCard({ p, className = "" }: { p: Product; className?: string }) {
  const scene = SCENE[p.slug];
  return (
    <li className={`flex flex-col rounded-[1.25rem] bg-[#F1F3EE] sm:rounded-[1.75rem] ${className}`}>
      <Link href={`/products/${p.slug}`} className="group flex flex-1 flex-col rounded-[inherit]">
        <span className="relative isolate mx-auto block h-[12.5rem] w-full pt-4 sm:h-[18rem] sm:pt-6">
          <span className="relative flex h-full items-end justify-center">
            {scene.pieces.map((x, i) => (
              <Image
                key={i}
                src={`/props/${x.src}.webp`}
                alt=""
                width={x.w}
                height={x.h}
                sizes="(min-width: 1024px) 110px, 16vw"
                className={`absolute bottom-0 h-auto max-w-none ${x.front ? "z-20" : ""}`}
                style={{ left: `${x.left}%`, width: `${x.width}%`, rotate: `${x.rotate ?? 0}deg` }}
              />
            ))}
            <span className="standing relative z-10 block" style={{ height: `${scene.height}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}>
              <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 220px, 30vw" className="origin-bottom object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
            </span>
          </span>
        </span>
        <span className="block flex-1 px-4 pt-5 text-[1rem] font-medium leading-snug sm:px-6 sm:pt-7 sm:text-lg sm:leading-snug">{p.name}</span>
      </Link>
      <div className="flex items-center justify-between gap-1.5 px-4 pb-4 pt-2.5 sm:px-6 sm:pb-6 sm:pt-3">
        <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
          <span className="text-[1.25rem] font-bold text-leaf sm:text-[1.5rem]">{inr(p.price)}</span>
          {p.mrp && p.mrp > p.price && <s className="text-[0.8125rem] text-stone sm:text-[0.9375rem]">{inr(p.mrp)}</s>}
        </p>
        <CartPill product={{ slug: p.slug, name: p.name }} />
      </div>
    </li>
  );
}

export default function Range() {
  return (
    <section id="range" className="wrap pb-20 pt-12 lg:pb-28 lg:pt-20">
      <h2 className="h2 mb-6 text-leaf lg:mb-10">Our Products</h2>
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </ul>
    </section>
  );
}

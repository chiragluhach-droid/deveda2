import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { CANVAS, worlds, type Shape } from "@/lib/worlds";

/** One picture, two shapes: the browser only downloads the one it needs. */
function Layer({ slug, type, priority }: { slug: string; type: "jpg" | "webp"; priority: boolean }) {
  const props = (shape: Shape, sizes: string) => getImageProps({ src: `/worlds/${slug}-${shape}.${type}`, alt: "", width: CANVAS[shape].w, height: CANVAS[shape].h, sizes, priority, loading: priority ? undefined : "eager" }).props;
  const wide = props("wide", "1000px");
  const { style, ...tall } = props("tall", "100vw");
  void style;
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={wide.srcSet} sizes={wide.sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...tall} alt="" className="absolute inset-0 h-full w-full object-cover object-bottom" />
    </picture>
  );
}

function HindiWord({ slug, shape, className }: { slug: string; shape: Shape; className: string }) {
  const w = worlds[slug];
  const c = CANVAS[shape];
  const { size, y, tuck } = w[shape];
  return (
    <svg lang="hi" viewBox={`0 0 ${c.w} ${c.h}`} preserveAspectRatio="xMidYMax slice" className={`absolute inset-0 h-full w-full ${className}`}>
      <g className="hindi" fill="#FFF0D6" fillOpacity={w.wordOpacity} style={{ fontFamily: "var(--font-rozha)", fontSize: size }}>
        <text x={c.cx - tuck} y={y} textAnchor="end">
          {w.word[0]}
        </text>
        <text x={c.cx + tuck} y={y}>
          {w.word[1]}
        </text>
      </g>
    </svg>
  );
}

/**
 * A product in its own studio set, filling its parent. Back to front: the set, the
 * ingredient's name in Hindi, then the product again on its own, so the word runs behind it.
 */
export default function WorldScene({ slug, priority = false }: { slug: string; priority?: boolean }) {
  const w = worlds[slug];
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{ "--deep": w.deep, background: `linear-gradient(${w.left.join(",")}) left / 50.5% 100% no-repeat, linear-gradient(${w.right.join(",")})` } as CSSProperties}
    >
      {/* on wider screens the product stands two thirds of the way across */}
      <div className="absolute inset-0 sm:inset-y-0 sm:left-[67%] sm:right-auto sm:aspect-[3000/1100] sm:h-full sm:-translate-x-[63.3333%]">
        <Layer slug={slug} type="jpg" priority={priority} />
        <HindiWord slug={slug} shape="tall" className="sm:hidden" />
        <HindiWord slug={slug} shape="wide" className="hidden sm:block" />
        <Layer slug={slug} type="webp" priority={priority} />
      </div>
      <div className="shade absolute inset-0" />
    </div>
  );
}

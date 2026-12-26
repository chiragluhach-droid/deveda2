"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import WorldScene from "@/components/WorldScene";
import { inr } from "@/lib/format";
import { products } from "@/lib/products";
import { worlds } from "@/lib/worlds";

const HOLD = 3400; // ms each world stays

export default function Hero() {
  const [{ i, prev }, setView] = useState({ i: 0, prev: -1 });
  const [picked, setPicked] = useState(false); // someone chose or swiped: stop moving on
  const [over, setOver] = useState(false);
  const [calm, setCalm] = useState(false);
  const touch = useRef<number | null>(null);
  const now = products[i];
  const playing = !picked && !over && !calm;

  useEffect(() => setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const go = (n: number) => setView((v) => (v.i === n ? v : { i: n, prev: v.i }));
  const step = (d: number) => setView((v) => ({ i: (v.i + d + products.length) % products.length, prev: v.i }));

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => !document.hidden && setView((v) => ({ i: (v.i + 1) % products.length, prev: v.i })), HOLD);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <section
      aria-label="Dé Veda products"
      className="on-colour relative isolate aspect-[1080/1540] w-full overflow-hidden font-albert text-cream sm:aspect-auto sm:h-[clamp(27rem,calc(100svh-6.5rem),40rem)]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocusCapture={() => setPicked(true)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = touch.current === null ? 0 : e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(d) < 45) return;
        setPicked(true);
        step(d < 0 ? 1 : -1);
      }}
    >
      {products.map((p, n) => (
        <div
          key={p.slug}
          className={`absolute inset-0 ${
            n === i
              ? prev < 0
                ? "z-20"
                : "z-20 [animation:wipe_850ms_cubic-bezier(.65,0,.15,1)_both] [&_.hindi]:[animation:word_1100ms_cubic-bezier(.2,.8,.2,1)_both]"
              : n === prev
                ? "z-10 [animation:slip_850ms_cubic-bezier(.65,0,.15,1)_both]"
                : "invisible"
          }`}
        >
          <WorldScene slug={p.slug} priority={n === 0} />
        </div>
      ))}

      <div className="wrap relative z-30 flex h-full flex-col justify-between pb-3 pt-[0.95rem] sm:pb-6 sm:pt-12">
        <h1 className="font-rozha text-[2.6875rem] leading-[1.1] sm:mt-auto sm:text-[length:clamp(2.5rem,4.7vw,4.25rem)]">
          {["Rooted in Veda.", "Rising in you."].map((line, n) => (
            <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span className="block [animation:rise_900ms_cubic-bezier(.16,1,.3,1)_both]" style={{ animationDelay: `${80 + n * 90}ms` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="sm:mb-auto sm:mt-6">
          <div className="flex">
            <Link key={now.slug} href={`/products/${now.slug}`} className="min-w-0 [animation:appear_500ms_ease-out_both] sm:text-xl">
              <span className="block truncate text-[1.0625rem] font-semibold sm:text-[1.375rem]">{now.short}</span>
              <span className="mt-0.5 block text-[0.9375rem] tabular-nums sm:text-lg">
                {now.size}, {inr(now.price)}
              </span>
            </Link>
          </div>
        </div>

        <div role="group" aria-label="Choose how you take it" className="mt-3.5 grid grid-cols-4 gap-3 sm:mt-0 sm:flex sm:gap-8">
          {products.map((p, n) => (
            <button
              key={p.slug}
              type="button"
              aria-pressed={n === i}
              aria-label={`${worlds[p.slug].verb}: ${p.name}`}
              onClick={() => {
                setPicked(true);
                go(n);
              }}
              className={`pb-1 pt-1.5 text-left text-[0.9375rem] font-medium transition-opacity duration-300 sm:min-w-20 sm:text-lg ${n === i ? "" : "opacity-70 hover:opacity-100"}`}
            >
              {worlds[p.slug].verb}
              <span aria-hidden className="mt-2 block h-[3px] overflow-hidden rounded-full bg-cream/25">
                {n === i && <span key={String(playing)} className="block h-full origin-left bg-cream" style={playing ? { animation: `fill ${HOLD}ms linear both` } : undefined} />}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

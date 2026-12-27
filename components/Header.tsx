"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import Logo from "@/components/Logo";
import { openBag, useBag } from "@/lib/bag";

export default function Header() {
  const { count } = useBag();
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const on = () => setLifted(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b bg-paper/90 backdrop-blur-md transition-colors duration-300 ${lifted ? "border-line" : "border-transparent"}`}>
      <div className="wrap flex h-[3.125rem] items-center pt-1 lg:h-[4.25rem] lg:pt-0 justify-between gap-6">
        <Logo className="-ml-2 text-leaf sm:-ml-4 lg:-ml-7" />
        <nav aria-label="Main" className="hidden items-center gap-9 text-sm font-medium md:flex">
          <Link href="/#range" className="link decoration-transparent">
            Our products
          </Link>
          <Link href="/products/seabuckthorn-ashwagandha-juice" className="link decoration-transparent">
            Juice
          </Link>
          <Link href="/products/shilajit-gummies" className="link decoration-transparent">
            Shilajit gummies
          </Link>
          <Link href="/products/hair-oil" className="link decoration-transparent">
            Hair oil
          </Link>
          <Link href="/orders" className="link decoration-transparent">
            Your orders
          </Link>
        </nav>
        <button type="button" onClick={openBag} aria-label={count ? `Open bag, ${count} in it` : "Open bag"} className="relative -mr-2 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-shell">
          <ShoppingBag size={21} strokeWidth={1.7} aria-hidden />
          {count > 0 && (
            <span key={count} aria-hidden className="absolute right-0.5 top-0.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-leaf px-1 text-[0.6875rem] font-bold leading-none tabular-nums text-paper ring-2 ring-paper [animation:appear_250ms_ease-out_both]">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

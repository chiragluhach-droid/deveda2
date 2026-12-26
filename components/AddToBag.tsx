"use client";

import { useEffect, useRef } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { bag, useBag } from "@/lib/bag";
import type { Product } from "@/lib/products";
import { shop } from "@/lib/shop";

type Props = { product: Pick<Product, "slug" | "name">; className?: string; onLeaf?: boolean };

/** A round + that opens into − n + once the product is in the bag. */
export default function AddToBag({ product, className = "", onLeaf = false }: Props) {
  const qty = useBag().qtyOf(product.slug);
  const plus = useRef<HTMLButtonElement>(null);
  return (
    <div
      role="group"
      aria-label={`${product.name} in your bag`}
      className={`flex h-11 shrink-0 items-center justify-end overflow-hidden rounded-full transition-[width,background-color] duration-300 ease-out ${qty ? "w-[6.75rem]" : "w-11"} ${qty ? (onLeaf ? "bg-paper/15" : "bg-leaf/10") : ""} ${className}`}
    >
      {qty > 0 && (
        <>
          <button
            type="button"
            aria-label="One less"
            onClick={() => {
              if (qty === 1) plus.current?.focus({ preventScroll: true });
              bag.set(product.slug, qty - 1);
            }}
            className="grid h-11 w-9 shrink-0 place-items-center rounded-full"
          >
            <Minus size={16} aria-hidden />
          </button>
          <span aria-live="polite" className="w-7 shrink-0 text-center text-[0.9375rem] font-semibold tabular-nums">
            {qty}
            <span className="sr-only"> in bag</span>
          </span>
        </>
      )}
      <button
        ref={plus}
        type="button"
        aria-label={qty ? "One more" : `Add ${product.name} to bag`}
        disabled={qty >= shop.maxQty}
        onClick={() => bag.add(product.slug)}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-200 active:scale-95 disabled:opacity-40 ${onLeaf ? "bg-paper text-leaf hover:bg-white" : "bg-leaf text-paper hover:bg-leaf-deep"}`}
      >
        <Plus size={19} strokeWidth={2.2} aria-hidden />
      </button>
    </div>
  );
}

/** The full-width version, for the product page. */
export function AddToBagWide({ product, className = "" }: Props) {
  const qty = useBag().qtyOf(product.slug);
  const box = useRef<HTMLDivElement>(null);
  const refocus = useRef<"plus" | "add" | null>(null);
  useEffect(() => {
    if (refocus.current) box.current?.querySelector<HTMLButtonElement>(`[data-k=${refocus.current}]`)?.focus({ preventScroll: true });
    refocus.current = null;
  }, [qty]);
  const step = "grid h-full w-12 shrink-0 place-items-center rounded-full transition-colors hover:bg-shell disabled:opacity-35";
  return (
    <div ref={box} className={className}>
      {qty === 0 ? (
        <button
          type="button"
          data-k="add"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => {
            refocus.current = "plus";
            bag.add(product.slug);
          }}
          className="btn btn-leaf w-full"
        >
          <Plus size={18} strokeWidth={2.2} aria-hidden /> Bag
        </button>
      ) : (
        <div role="group" aria-label={`${product.name} in your bag`} className="flex h-12 w-full items-center justify-between rounded-full border border-leaf">
          <button
            type="button"
            aria-label="One less"
            onClick={() => {
              if (qty === 1) refocus.current = "add";
              bag.set(product.slug, qty - 1);
            }}
            className={step}
          >
            <Minus size={17} aria-hidden />
          </button>
          <span aria-live="polite" className="text-base font-semibold tabular-nums">
            {qty}
            <span className="sr-only"> in bag</span>
          </span>
          <button type="button" data-k="plus" aria-label="One more" disabled={qty >= shop.maxQty} onClick={() => bag.add(product.slug)} className={step}>
            <Plus size={17} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

/** The product card's outlined cart pill. It opens into − n + once the product is in the bag. */
export function CartPill({ product, className = "" }: Props) {
  const qty = useBag().qtyOf(product.slug);
  const main = useRef<HTMLButtonElement>(null);
  return (
    <div role="group" aria-label={`${product.name} in your bag`} className={`flex h-9 shrink-0 items-center overflow-hidden rounded-full border-[1.5px] border-leaf text-leaf sm:h-10 ${className}`}>
      {qty > 0 && (
        <>
          <button
            type="button"
            aria-label="One less"
            onClick={() => {
              if (qty === 1) main.current?.focus({ preventScroll: true });
              bag.set(product.slug, qty - 1);
            }}
            className="grid h-full w-7 place-items-center transition-colors hover:bg-leaf/10 sm:w-9"
          >
            <Minus size={15} strokeWidth={2.2} aria-hidden />
          </button>
          <span aria-live="polite" className="w-5 text-center text-sm font-bold tabular-nums">
            {qty}
            <span className="sr-only"> in bag</span>
          </span>
        </>
      )}
      <button
        ref={main}
        type="button"
        aria-label={qty ? "One more" : `Add ${product.name} to bag`}
        disabled={qty >= shop.maxQty}
        onClick={() => bag.add(product.slug)}
        className={`grid h-full place-items-center transition-colors disabled:opacity-40 ${qty ? "w-7 hover:bg-leaf/10 sm:w-9" : "w-[3.25rem] hover:bg-leaf hover:text-paper sm:w-16"}`}
      >
        {qty ? <Plus size={15} strokeWidth={2.2} aria-hidden /> : <ShoppingCart size={18} strokeWidth={1.8} aria-hidden />}
      </button>
    </div>
  );
}

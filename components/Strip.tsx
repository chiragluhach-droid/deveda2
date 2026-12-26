"use client";

import { Truck } from "lucide-react";
import { useBag } from "@/lib/bag";
import { inr } from "@/lib/format";
import { shop } from "@/lib/shop";

/** The strip above the header. It keeps count once something is in the bag. */
export default function Strip() {
  const { subtotal } = useBag();
  const left = shop.freeDeliveryOver - subtotal;
  return (
    <p role="status" className="flex h-9 items-center justify-center gap-2 bg-[#E4EFE6] px-4 text-center text-[0.8125rem] font-medium text-leaf">
      <Truck size={16} strokeWidth={1.8} aria-hidden className="shrink-0" />
      {subtotal === 0 ? `Free delivery on orders of ${inr(shop.freeDeliveryOver)} and above` : left > 0 ? `Add ${inr(left)} more for free delivery` : "Your delivery is free"}
    </p>
  );
}

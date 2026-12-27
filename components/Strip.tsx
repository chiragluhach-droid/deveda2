"use client";

import { useBag } from "@/lib/bag";
import { inr } from "@/lib/format";
import { shop } from "@/lib/shop";

/** The thin line above the header. Its text drifts past; the first message keeps count of the bag. */
export default function Strip() {
  const { subtotal } = useBag();
  const left = shop.freeDeliveryOver - subtotal;
  const delivery = subtotal === 0 ? `Free delivery on orders of ${inr(shop.freeDeliveryOver)} and above` : left > 0 ? `Add ${inr(left)} more for free delivery` : "Your delivery is free";
  const messages = ["Pay by UPI, card or cash on delivery", shop.tagline, delivery];

  return (
    <div className="overflow-hidden bg-black text-white">
      <p role="status" className="sr-only">
        {delivery}
      </p>
      {/* One round of messages waits just off the right edge; earlier rounds sit before it. So the page
          opens with free delivery complete at the right, and moving by one round loops without a join. */}
      <div aria-hidden className="relative h-7">
        <div className="still absolute left-full top-0 flex h-full [animation:pass_35s_linear_infinite] hover:[animation-play-state:paused]">
          <div className="absolute right-full top-0 flex h-full">
            {[0, 1, 2, 3, 4].map((k) => (
              <Round key={k} messages={messages} />
            ))}
          </div>
          <Round messages={messages} />
        </div>
      </div>
    </div>
  );
}

function Round({ messages }: { messages: string[] }) {
  return messages.map((m, i) => (
    <span key={i} className="flex shrink-0 items-center whitespace-nowrap text-xs font-medium">
      {m}
      <span className="mx-6 h-1 w-1 rounded-full bg-white" />
    </span>
  ));
}

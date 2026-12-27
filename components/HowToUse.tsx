import Image from "next/image";
import Link from "next/link";
import { bySlug } from "@/lib/products";

const steps = [
  { slug: "seabuckthorn-ashwagandha-juice", img: "pour", verb: "Pour", how: "Shake the bottle, then pour against the marks on its side." },
  { slug: "shilajit-drops", img: "drop", verb: "Drop", how: "Measure it out with the dropper in the cap." },
  { slug: "shilajit-gummies", img: "chew", verb: "Chew", how: "Two gummies a day. One jar lasts a month." },
  { slug: "hair-oil", img: "massage", verb: "Massage", how: "Warm a little in your palms, work it into the scalp, then wash as usual." },
];

export default function HowToUse() {
  return (
    <section aria-labelledby="how-to-use" className="py-12 lg:py-20">
      <h2 id="how-to-use" className="wrap text-center font-display text-[1.625rem] leading-tight text-leaf sm:text-[2rem] lg:text-[2.375rem]">
        How to use
      </h2>
      {/* phones swipe, with the next card peeking in; wider screens show all four */}
      <ul className="mx-auto mt-5 flex max-w-[90rem] snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-10 lg:mt-10 lg:grid-cols-4 lg:px-16 [&::-webkit-scrollbar]:hidden">
        {steps.map((s) => (
          <li key={s.slug} className="w-[68%] shrink-0 snap-start sm:w-auto">
            <Link href={`/products/${s.slug}`} className="group block">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem]">
                <Image src={`/use/${s.img}.jpg`} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 68vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
                <span className="absolute bottom-3.5 left-4 font-display text-[1.875rem] leading-none text-paper sm:bottom-5 sm:left-5 lg:text-4xl">{s.verb}</span>
              </span>
              <span className="mt-3 block px-1 text-[0.9375rem] font-medium leading-snug">{bySlug(s.slug)!.short}</span>
              <span className="mt-1 block text-pretty px-1 text-sm leading-relaxed text-stone">{s.how}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="wrap mt-7 text-center text-[0.8125rem] leading-relaxed text-stone">Serving sizes are printed on each carton. If you are pregnant, nursing or on medication, ask your doctor first.</p>
    </section>
  );
}

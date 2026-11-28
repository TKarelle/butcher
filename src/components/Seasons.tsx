"use client";

import Image from "next/image";
import { Photo, TicketLink, Title } from "./ui";

/** Only items with a direct shop post or a named customer review. */
const seasons = [
  {
    when: "January",
    title: "Haggis for Burns Night",
    note: "From Fife, Scotland",
    src: "/images/haggis-for-burns-night.png",
  },
  {
    when: "Year round",
    title: "Burgers & steak skewers",
    note: "Made in the shop",
    src: "/images/burgers-and-steak-skewers.png",
  },
  {
    when: "Game season",
    title: "Local venison",
    note: "Steaks, burgers & haunch",
    src: "/images/local-venison.png",
  },
];

export function Seasons() {
  return (
    <section id="seasons" className="py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Title className="reveal">Through the year</Title>

        <div className="reveal mt-8 grid gap-4 lg:grid-cols-12">
          <div className="relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-ink p-8 text-linen md:p-12 lg:col-span-6 lg:row-span-3">
            <Image
              src="/images/christmas-in-the-window.png"
              alt="Christmas display in the Mills & Sons shop window"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(163,39,31,.95)_0%,rgba(163,39,31,.55)_55%,rgba(20,30,45,.25)_100%)]" />
            <div className="relative">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-linen/80">Christmas</p>
              <h3 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] uppercase leading-[0.95]">
                Christmas order forms
              </h3>
              <p className="mt-4 max-w-sm text-lg text-linen/85">
                Forms are at the counter. Customers order turkey and ham for the Christmas table.
              </p>
              <div className="mt-8">
                <TicketLink
                  href="#order"
                  variant="linen"
                  onClick={() => window.dispatchEvent(new CustomEvent("prefill-order", { detail: "christmas" }))}
                >
                  Reserve for Christmas
                </TicketLink>
              </div>
            </div>
          </div>

          {seasons.map((s) => (
            <div key={s.title} className="flex items-center gap-5 lg:col-span-6">
              <Photo
                label={s.title}
                src={s.src}
                sizes="144px"
                className="aspect-square h-auto w-28 shrink-0 md:w-36"
              />
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-blood">{s.when}</p>
                <h3 className="mt-2 font-display text-2xl uppercase leading-none md:text-3xl">{s.title}</h3>
                <p className="mt-2 text-[15px] text-ink-soft">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

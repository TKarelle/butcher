"use client";

import { useState } from "react";
import { counter, type CounterTab } from "@/lib/data";
import { Animal, Hen, Knife, Loaf, Photo, TicketLink, Title } from "./ui";

function TabIcon({ mask, className }: { mask: CounterTab["mask"]; className: string }) {
  if (mask === "hen") return <Hen className={`h-8 w-auto ${className}`} />;
  if (mask === "knife") return <Knife className={`h-6 w-auto ${className}`} />;
  if (mask === "loaf") return <Loaf className={`h-7 w-auto ${className}`} />;
  const w = { cow: "w-14", pig: "w-[3.4rem]", sheep: "w-10" }[mask];
  return <Animal kind={mask} className={`${w} ${className}`} />;
}

export function Counter() {
  const [active, setActive] = useState(counter[0].id);
  const tab = counter.find((c) => c.id === active)!;

  return (
    <section id="counter" className="tiles py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Title>The counter</Title>
          <p className="max-w-sm text-lg text-ink-soft">Locally reared, hung and cut in the shop. Ask and we&apos;ll cut it your way.</p>
        </div>

        <div role="tablist" aria-label="Meat and deli" className="reveal mt-8 grid grid-cols-3 gap-2 md:grid-cols-6">
          {counter.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                aria-controls="counter-panel"
                onClick={() => setActive(c.id)}
                className={`ticket group flex h-24 flex-col items-center justify-between px-3 pb-3 pt-4 transition-colors ${
                  on ? "bg-blood text-linen" : "bg-paper text-ink hover:bg-sky-soft"
                }`}
              >
                <span className="flex flex-1 items-center">
                  <TabIcon
                    mask={c.mask}
                    className={`transition-transform duration-500 group-hover:-translate-y-0.5 ${on ? "text-linen" : "text-sky-deep"}`}
                  />
                </span>
                <span className="text-[12px] font-semibold uppercase leading-tight tracking-[0.12em]">{c.label}</span>
              </button>
            );
          })}
        </div>

        <div id="counter-panel" role="tabpanel" aria-label={tab.label} className="mt-6">
          <ul key={tab.id} className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 xl:grid-cols-6">
            {tab.items.slice(0, 5).map((it) => (
              <li key={it.name} className="group">
                <Photo label={it.name} src={it.image} sizes="(min-width: 1280px) 16vw, (min-width: 768px) 33vw, 50vw" className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[0.985]" />
                <h3 className="mt-3 font-display text-xl uppercase leading-tight md:text-2xl">{it.name}</h3>
                <p className="mt-0.5 text-[14px] text-ink-soft">{it.note}</p>
              </li>
            ))}
            <li className="flex flex-col items-center justify-center gap-5 bg-ink p-5 text-center text-linen md:p-6 xl:aspect-[4/5]">
              <Animal kind="trio" className="w-[70%] max-w-[8rem] text-sky" />
              <p className="font-display text-3xl uppercase leading-none">
                Can&apos;t see it?
                <span className="block text-sky">Just ask.</span>
              </p>
              <TicketLink href="#order" className="whitespace-nowrap max-md:gap-2! max-md:px-4! max-md:tracking-[0.08em]! xl:gap-2! xl:px-4! xl:tracking-[0.08em]!">
                Order ahead
              </TicketLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav, shop } from "@/lib/data";

export function Header() {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-paper">
        <div className="mx-auto flex h-[5.5rem] max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#top" aria-label="Mills & Sons, back to top" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Mills & Sons (Southwold) Limited"
              width={1008}
              height={399}
              priority
              className="h-auto w-[132px]"
            />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-10 text-[13px] font-semibold uppercase tracking-[0.14em]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-blood">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <a href={shop.phoneHref} className="hidden text-[14px] font-semibold md:block hover:text-blood">
              {shop.phone}
            </a>
            <button
              type="button"
              onClick={() => setMenu(true)}
              className="flex size-11 flex-col items-center justify-center gap-[6px] lg:hidden"
              aria-label="Open menu"
            >
              <span className="h-[2px] w-7 bg-ink" />
              <span className="h-[2px] w-7 bg-ink" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[70] flex flex-col bg-ink text-linen transition-opacity duration-300 lg:hidden ${
          menu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menu}
      >
        <div className="flex justify-end px-5 py-6">
          <button type="button" onClick={() => setMenu(false)} className="text-sm font-semibold uppercase tracking-[0.16em]">
            Close
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-5">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="font-display text-5xl uppercase">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="px-5 pb-10 text-linen/70">
          <p>{shop.street}, {shop.town}</p>
          <a href={shop.phoneHref} className="text-linen">{shop.phone}</a>
        </div>
      </div>
    </>
  );
}

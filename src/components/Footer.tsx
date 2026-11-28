import { nav, shop } from "@/lib/data";
import { Animal } from "./ui";

export function Footer() {
  return (
    <footer className="bg-ink text-linen">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Animal kind="trio" className="w-40 text-sky" />
            <p className="mt-5 font-display text-5xl uppercase">Mills &amp; Sons</p>
            <p className="mt-2 text-[13px] uppercase tracking-[0.3em] text-sky">Family butchers · Southwold</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <ul className="space-y-2 text-[15px]">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-sky">{n.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="text-[15px] text-linen/80 md:col-span-3">
            <address>
              {shop.street}<br />
              {shop.town}, {shop.county} {shop.postcode}
            </address>
            <a href={shop.phoneHref} className="mt-3 block font-semibold text-linen hover:text-sky">{shop.phone}</a>
            <p className="mt-1">Mon – Sat · 8am – 5pm</p>
          </div>

          <ul className="space-y-2 text-[15px] md:col-span-2">
            {shop.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-sky">{s.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-16 border-t border-linen/15 pt-6 text-[12px] text-linen/50">
          © {shop.legalName} · Company No. {shop.companyNumber}
        </p>
      </div>
    </footer>
  );
}

import Image from "next/image";
import { shop } from "@/lib/data";
import { Animal, Title } from "./ui";

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

type Shot = {
  src: string;
  label: string;
  focus?: string;
  /** Lives in the 4th desktop column — hidden on mobile */
  desktopOnly?: boolean;
};

const feed: Shot[] = [
  { src: "/images/sunday-roasting-joints.jpeg", label: "Sunday roasting joints", focus: "50% 45%" },
  { src: "/images/beef-steak.jpeg", label: "Steaks", focus: "50% 50%" },
  { src: "/images/beef-burger.png", label: "Beef burgers", focus: "50% 35%", desktopOnly: true },
  { src: "/images/sausages-made-this-morning.png", label: "Sausages", focus: "50% 40%" },
  { src: "/images/cotes-agneau-fraiches-plateau-boucherie-artisanale.jpeg", label: "Lamb chops", focus: "50% 45%" },
  { src: "/images/christmas-cuts.jpg", label: "Christmas cuts", focus: "50% 50%" },
  { src: "/images/steak-skewers.jpeg", label: "Steak skewers", focus: "50% 50%", desktopOnly: true },
];

export function Gallery() {
  const insta = shop.socials[0];

  return (
    <section id="gallery" className="bg-ink py-12 text-linen md:py-14">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Title className="text-linen">Life at No. 23</Title>
          <a
            href={insta.href}
            target="_blank"
            rel="noreferrer"
            className="ticket group inline-flex items-center gap-3 self-start bg-blood px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-linen transition-colors hover:bg-blood-deep sm:self-auto"
          >
            <InstagramIcon className="size-4" />
            Follow us
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/*
          Desktop: 4×2 squares (photos + Follow card). 4th column = desktopOnly.
          Mobile: 2 cols, desktopOnly hidden.
        */}
        <div className="reveal mt-7 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
          {feed.map((shot) => (
            <a
              key={shot.src}
              href={insta.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative aspect-square overflow-hidden bg-ink-soft ${
                shot.desktopOnly ? "hidden lg:block" : ""
              }`}
            >
              <Image
                src={shot.src}
                alt={shot.label}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                style={{ objectPosition: shot.focus ?? "50% 50%" }}
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <span className="pointer-events-none absolute inset-0 bg-blood/0 transition-colors duration-500 group-hover:bg-blood/25" />
            </a>
          ))}

          <a
            href={insta.href}
            target="_blank"
            rel="noreferrer"
            className="group relative flex aspect-square flex-col items-center justify-center gap-3 bg-blood px-4 text-center text-linen transition-colors hover:bg-blood-deep"
          >
            <Animal
              kind="trio"
              className="w-[68%] max-w-[9rem] text-linen transition-transform duration-500 group-hover:scale-105"
            />
            <span className="font-display text-3xl uppercase leading-none">Follow us</span>
            <InstagramIcon className="size-5 opacity-80" />
          </a>
        </div>
      </div>
    </section>
  );
}

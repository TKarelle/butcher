import Image from "next/image";
import { TicketLink } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative h-[72svh] min-h-[440px] overflow-hidden bg-ink md:h-[calc(100svh-5.5rem)] md:min-h-[560px]">
      <Image
        src="/images/shopfront.jpg"
        alt="Henry and George Mills outside the Mills & Sons butcher's shop on Market Place, Southwold"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[78%_42%] md:object-[70%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,30,45,.9)_0%,rgba(20,30,45,.45)_45%,rgba(20,30,45,.05)_75%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(20,30,45,.55)_0%,rgba(20,30,45,0)_60%)]"
      />

      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-14 md:px-10 md:pb-20">
        <h1 className="max-w-4xl font-display text-[clamp(2.8rem,6.2vw,6rem)] uppercase leading-[1] text-linen">
          Butchers on Market Place
          <span className="block text-sky">since 1684.</span>
        </h1>
        <div className="mt-10">
          <TicketLink href="#counter">See the counter</TicketLink>
        </div>
      </div>
    </section>
  );
}

import { reviews, shop } from "@/lib/data";
import { Title } from "./ui";

const tilt = ["-rotate-[1.2deg]", "rotate-[0.8deg] md:translate-y-8", "-rotate-[0.6deg]"];

export function Reviews() {
  return (
    <section id="reviews" className="bg-bone py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Title>
            The friendliest
            <span className="block text-blood">butcher in town</span>
          </Title>
          <p className="flex items-baseline gap-3">
            <span className="font-display text-5xl">{shop.rating.score}</span>
            <span className="text-[15px] text-ink-soft">
              <span className="text-blood" aria-hidden>★★★★★</span>
              <br />
              {shop.rating.count} Google reviews
            </span>
          </p>
        </div>

        <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
          {reviews.slice(0, 3).map((r, i) => (
            <figure key={r.who} className={`reveal torn bg-linen px-6 pb-8 pt-8 ${tilt[i]}`}>
              <blockquote className="text-[16px] leading-relaxed">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 border-t border-dashed border-ink/25 pt-4 text-[13px] uppercase tracking-wider">
                <span className="font-semibold text-blood">{r.who}</span>
                <span className="text-ink/50"> · {r.where}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

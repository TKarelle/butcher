import { shop } from "@/lib/data";
import { Animal, Photo, Title } from "./ui";

const facts = [
  { n: "1684", t: "Butchers at No. 23" },
  { n: "2013", t: "Run by the Mills family" },
  { n: `${shop.rating.score}★`, t: `${shop.rating.count} Google reviews` },
];

export function About() {
  return (
    <section id="about" className="py-14 md:py-16">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-20">
        <div className="reveal grid grid-cols-5 gap-3 lg:col-span-6">
          <Photo label="The Mills family behind the counter at Mills & Sons, Southwold" src="/images/the-family-behind-the-counter.png" sizes="(min-width: 1024px) 30vw, 60vw" className="col-span-3 aspect-[3/4] lg:aspect-auto lg:h-[440px]" />
          <Photo label="Henry Mills at work in the butcher's shop" src="/images/henri-butcher.png" sizes="(min-width: 1024px) 20vw, 40vw" className="col-span-2 aspect-[2/3] self-end lg:aspect-auto lg:h-[340px]" />
        </div>

        <div className="reveal lg:col-span-6">
          <Animal kind="trio" className="w-24 text-sky" />
          <Title className="mt-6">
            A family butcher
            <span className="block text-blood">in Southwold</span>
          </Title>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
            In 2013 Charlie and Helen Mills took on the oldest shop in town for their five children. Today the
            family still runs the counter: Suffolk meat, cut by hand and wrapped in paper.
          </p>

          <dl className="mt-8 grid max-w-lg grid-cols-3 border-t border-ink/15">
            {facts.map((f) => (
              <div key={f.n} className="pt-5">
                <dt className="font-display text-3xl text-ink md:text-4xl">{f.n}</dt>
                <dd className="mt-1 text-[13px] text-ink-soft">{f.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

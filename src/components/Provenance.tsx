import { suppliers } from "@/lib/data";
import { Animal, Hen, Title } from "./ui";

const places = [
  { name: "Southwold", x: 513, y: 213, shop: true },
  { name: "Reydon", x: 455, y: 168 },
  { name: "Walberswick", x: 462, y: 272 },
  { name: "Wangford", x: 362, y: 108 },
  { name: "Blythburgh", x: 303, y: 236 },
  { name: "Sotherton", x: 230, y: 92, pin: "Sotherton Beef" },
  { name: "Bramfield", x: 130, y: 296, pin: "Where Charlie worked 28 years" },
  { name: "Halesworth", x: 78, y: 144 },
];

const grazing: { kind: "cow" | "sheep" | "pig"; left: string; top: string; w: string; flip?: boolean }[] = [
  { kind: "cow", left: "8%", top: "9%", w: "w-8" },
  { kind: "cow", left: "15%", top: "14%", w: "w-6", flip: true },
  { kind: "sheep", left: "42%", top: "8%", w: "w-5" },
  { kind: "sheep", left: "46%", top: "12%", w: "w-4", flip: true },
  { kind: "pig", left: "38%", top: "74%", w: "w-6" },
  { kind: "cow", left: "6%", top: "84%", w: "w-7", flip: true },
  { kind: "pig", left: "56%", top: "84%", w: "w-6", flip: true },
];

export function Provenance() {
  return (
    <section id="provenance" className="bg-ink py-12 text-linen md:py-14">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Title>
            Suffolk meat,
            <span className="block text-sky">from farms we know</span>
          </Title>
          <p className="max-w-sm text-lg text-linen/75">
            All our meat is sourced from local farmers. Ask at the counter what&apos;s in today — suppliers change with the seasons.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="reveal relative bg-linen p-3 text-ink md:p-4 lg:col-span-5">
            <div className="relative h-full">
              <svg viewBox="0 0 660 400" className="h-auto w-full" role="img" aria-label="Map of the farms and villages around Southwold">
                  <defs>
                    <pattern id="fields" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                      <line x1="0" y1="0" x2="0" y2="10" stroke="var(--color-ink)" strokeOpacity=".07" strokeWidth="1" />
                    </pattern>
                    <pattern id="waves" width="26" height="12" patternUnits="userSpaceOnUse">
                      <path d="M0 6 q6.5 -5 13 0 t13 0" fill="none" stroke="var(--color-sky-deep)" strokeOpacity=".35" strokeWidth="1" />
                    </pattern>
                  </defs>

                  <rect width="660" height="400" fill="url(#fields)" />
                  {/* Field boundaries */}
                  <g fill="none" stroke="var(--color-ink)" strokeOpacity=".12" strokeWidth="1">
                    <path d="M0 60 L180 40 L260 70 L420 30" />
                    <path d="M40 0 L70 120 L60 220 L90 400" />
                    <path d="M200 0 L210 160 L250 210" />
                    <path d="M0 250 L160 230 L250 280 L380 300 L430 400" />
                    <path d="M280 120 L400 140 L470 110" />
                    <path d="M160 330 L330 360 L360 400" />
                  </g>

                  {/* Sea */}
                  <path d="M574 0 L538 120 L523 200 L504 262 L484 300 L420 400 L660 400 L660 0 Z" fill="var(--color-sky-soft)" />
                  <path d="M574 0 L538 120 L523 200 L504 262 L484 300 L420 400 L660 400 L660 0 Z" fill="url(#waves)" />
                  <path d="M574 0 L538 120 L523 200 L504 262 L484 300 L420 400" fill="none" stroke="var(--color-sky-deep)" strokeWidth="1.5" />

                  {/* River Blyth */}
                  <path
                    d="M504 262 C 470 262, 440 248, 405 250 C 370 252, 350 235, 320 240 C 290 245, 270 228, 240 220 C 200 210, 180 200, 150 185 C 120 170, 100 160, 78 150 L 20 130"
                    fill="none"
                    stroke="var(--color-sky)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <ellipse cx="400" cy="250" rx="42" ry="10" fill="var(--color-sky)" opacity=".7" />
                  <text x="350" y="275" className="fill-sky-deep font-sans" fontSize="10" letterSpacing="2">
                    RIVER BLYTH
                  </text>
                  <text x="580" y="250" className="fill-sky-deep font-sans" fontSize="14" letterSpacing="6" fontWeight="600">
                    NORTH
                  </text>
                  <text x="590" y="270" className="fill-sky-deep font-sans" fontSize="14" letterSpacing="6" fontWeight="600">
                    SEA
                  </text>

                  {/* Roads to the shop */}
                  <path d="M230 92 C 300 130, 380 170, 513 213" fill="none" stroke="var(--color-blood)" strokeWidth="1.5" strokeDasharray="5 5" />

                  {places.map((p) => (
                    <g key={p.name}>
                      {p.shop ? (
                        <>
                          <circle cx={p.x} cy={p.y} r="16" fill="var(--color-blood)" opacity=".15" />
                          <circle cx={p.x} cy={p.y} r="8" fill="var(--color-blood)" />
                          <text x={p.x - 14} y={p.y - 22} textAnchor="end" className="fill-ink font-sans" fontSize="15" fontWeight="800" letterSpacing="1.5">
                            SOUTHWOLD
                          </text>
                          <text x={p.x - 14} y={p.y - 8} textAnchor="end" className="fill-blood font-sans" fontSize="10">
                            No. 23 Market Place
                          </text>
                        </>
                      ) : p.pin ? (
                        <>
                          <rect x={p.x - 5} y={p.y - 5} width="10" height="10" transform={`rotate(45 ${p.x} ${p.y})`} fill="var(--color-ink)" />
                          <text x={p.x} y={p.y - 14} textAnchor="middle" className="fill-ink font-sans" fontSize="12" fontWeight="700" letterSpacing="1.2">
                            {p.name.toUpperCase()}
                          </text>
                          <text x={p.x} y={p.y + 22} textAnchor="middle" className="fill-ink-soft font-sans" fontSize="9.5">
                            {p.pin}
                          </text>
                        </>
                      ) : (
                        <>
                          <circle cx={p.x} cy={p.y} r="3" fill="var(--color-ink)" opacity=".6" />
                          <text x={p.x + 7} y={p.y + 4} className="fill-ink-soft font-sans" fontSize="10">
                            {p.name}
                          </text>
                        </>
                      )}
                    </g>
                  ))}

                  {/* Compass & scale */}
                  <g transform="translate(610 40)">
                    <circle r="18" fill="none" stroke="var(--color-ink)" strokeOpacity=".4" />
                    <path d="M0 -15 L5 0 L0 15 L-5 0 Z" fill="var(--color-ink)" opacity=".75" />
                    <path d="M0 -15 L5 0 L-5 0 Z" fill="var(--color-blood)" />
                    <text y="-24" textAnchor="middle" className="fill-ink font-sans" fontSize="10" fontWeight="700">N</text>
                  </g>
                  <g transform="translate(24 375)">
                    <rect width="58" height="5" fill="var(--color-ink)" />
                    <rect x="58" width="58" height="5" fill="none" stroke="var(--color-ink)" />
                    <text y="-6" className="fill-ink-soft font-sans" fontSize="9">0</text>
                    <text x="110" y="-6" className="fill-ink-soft font-sans" fontSize="9">2 miles</text>
                  </g>
                </svg>

              {grazing.map((g, i) => (
                <Animal
                  key={i}
                  kind={g.kind}
                  className={`absolute text-sky-deep/60 ${g.w}`}
                  style={{ left: g.left, top: g.top, transform: g.flip ? "scaleX(-1)" : undefined }}
                />
              ))}
            </div>
          </div>

          <div className="reveal flex h-full min-h-0 flex-col lg:col-span-7">
            <ul className="shrink-0 divide-y divide-linen/15 border-y border-linen/15">
              {suppliers.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="font-display text-xl uppercase">{s.name}</span>
                  <span className="shrink-0 text-[13px] text-linen/60">{s.place}</span>
                </li>
              ))}
            </ul>
            {/* Logo-style animal row — fills leftover space under the list */}
            <div
              className="mt-4 flex h-[200px] flex-1 items-center justify-center lg:h-0"
              aria-hidden
            >
              <div className="flex w-full max-w-md items-end justify-center gap-3 text-sky sm:gap-5 md:max-w-lg md:gap-6">
                <Animal kind="sheep" className="w-[18%] max-w-[4.5rem]" />
                <Animal kind="cow" className="w-[28%] max-w-[7rem]" />
                <Animal kind="pig" className="w-[22%] max-w-[5.5rem]" />
                <Hen className="mb-0.5 w-[16%] max-w-[4rem]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

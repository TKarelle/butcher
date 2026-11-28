"use client";

import { useEffect, useState, type FormEvent } from "react";
import { hours, shop } from "@/lib/data";
import { useShopStatus } from "@/lib/useShopStatus";
import { Animal, Title } from "./ui";

const topics = [
  { id: "christmas", label: "Christmas order" },
  { id: "collection", label: "Order for collection" },
  { id: "cut", label: "A special cut" },
  { id: "general", label: "Something else" },
];

export function Visit() {
  const status = useShopStatus();
  const [topic, setTopic] = useState("collection");
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const onPrefill = (e: Event) => setTopic((e as CustomEvent<string>).detail);
    window.addEventListener("prefill-order", onPrefill);
    return () => window.removeEventListener("prefill-order", onPrefill);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const [name, email, phone, date, message] = ["name", "email", "phone", "date", "message"].map(get);

    const next: Record<string, string> = {};
    if (!name) next.name = "Please add your name";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please add a valid email";
    if (message.length < 5) next.message = "What can we get ready for you?";
    setErrors(next);
    if (Object.keys(next).length) return;

    const label = topics.find((t) => t.id === topic)?.label ?? "Enquiry";
    const details = [`Name: ${name}`, `Email: ${email}`];
    if (phone) details.push(`Phone: ${phone}`);
    if (date) details.push(`Collection date: ${date}`);
    const body = `${details.join("\n")}\n\n${message}`;
    window.location.href = `mailto:${shop.email}?subject=${encodeURIComponent(`${label} · ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input =
    "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-[17px] outline-none transition-colors placeholder:text-ink/45 focus:border-blood";

  return (
    <section id="visit" className="py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Title className="reveal">Visit the shop</Title>

        <div className="reveal mt-8 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-7 bg-linen p-7 md:p-8 lg:col-span-5">
            <div>
              <address className="font-display text-3xl uppercase leading-tight md:text-4xl">
                {shop.street}
                <br />
                {shop.town} {shop.postcode}
              </address>
              <a href={shop.mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[15px] font-semibold text-blood underline underline-offset-4">
                Get directions ↗
              </a>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em]">Opening hours</h3>
                {status && (
                  <span className={`text-[13px] font-semibold ${status.open ? "text-[#3f7f4c]" : "text-blood"}`}>
                    {status.open ? "Open now" : "Closed now"}
                  </span>
                )}
              </div>
              <dl className="mt-4 space-y-2 text-[16px]">
                <div className={`flex justify-between ${status && status.today !== 0 ? "font-semibold" : ""}`}>
                  <dt>Monday – Saturday</dt>
                  <dd>8am – 5pm</dd>
                </div>
                <div className={`flex justify-between text-ink-soft ${status?.today === 0 ? "font-semibold" : ""}`}>
                  <dt>{hours[0].day}</dt>
                  <dd>Closed</dd>
                </div>
              </dl>
            </div>

            <div className="mt-auto flex flex-col gap-1 border-t border-ink/15 pt-6">
              <a href={shop.phoneHref} className="font-display text-3xl hover:text-blood">{shop.phone}</a>
              <a href={`mailto:${shop.email}`} className="break-all text-[15px] font-semibold text-ink-soft hover:text-blood">
                {shop.email}
              </a>
            </div>
          </div>

          <div className="min-h-[340px] bg-linen p-2 lg:col-span-7">
            <iframe
              title="Map of Mills & Sons butchers, 23 Market Place, Southwold"
              src={shop.mapsEmbed}
              className="size-full min-h-[340px] border-0 grayscale-[70%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div id="order" className="reveal mt-16 grid scroll-mt-24 md:mt-20 bg-linen lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center gap-8 bg-ink p-8 text-center text-linen md:p-12 lg:col-span-5">
            <Animal kind="trio" className="w-[55%] max-w-[11rem] text-sky" />
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] uppercase leading-[0.95]">
              Order ahead,
              <span className="block text-sky">collect in store</span>
            </h3>
            <p className="text-linen/75">
              Need it today? Call{" "}
              <a href={shop.phoneHref} className="font-semibold text-linen underline underline-offset-4">{shop.phone}</a>
            </p>
          </div>

          <div className="p-8 md:p-12 lg:col-span-7">
            {sent ? (
              <div className="flex h-full flex-col justify-center py-8">
                <p className="font-display text-5xl uppercase">Thank you</p>
                <p className="mt-4 max-w-md text-lg text-ink-soft">
                  Your email is ready to send. No email app? Write to{" "}
                  <a className="text-blood underline" href={`mailto:${shop.email}`}>{shop.email}</a>.
                </p>
                <button type="button" onClick={() => setSent(false)} className="mt-6 self-start text-[14px] font-semibold underline underline-offset-4">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <fieldset>
                  <legend className="sr-only">What is it about?</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {topics.map((t) => (
                      <label
                        key={t.id}
                        className={`ticket cursor-pointer px-2 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors sm:px-3 sm:text-[12px] sm:tracking-[0.1em] ${
                          topic === t.id ? "bg-blood text-linen" : "bg-bone hover:bg-sky-soft"
                        }`}
                      >
                        <input
                          type="radio"
                          name="topic"
                          value={t.id}
                          checked={topic === t.id}
                          onChange={() => setTopic(t.id)}
                          className="sr-only"
                        />
                        {t.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {[
                    { id: "name", label: "Name", type: "text", auto: "name" },
                    { id: "email", label: "Email", type: "email", auto: "email" },
                    { id: "phone", label: "Phone (optional)", type: "tel", auto: "tel" },
                    { id: "date", label: "Collection date (optional)", type: "text", auto: "off" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="sr-only">{f.label}</label>
                      <input id={f.id} name={f.id} type={f.type} autoComplete={f.auto} placeholder={f.label} aria-invalid={!!errors[f.id]} className={input} />
                      {errors[f.id] && <p className="mt-1 text-[13px] text-blood">{errors[f.id]}</p>}
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="sr-only">Your order</label>
                    <textarea id="message" name="message" rows={3} placeholder="Your order or question" aria-invalid={!!errors.message} className={`${input} resize-none`} />
                    {errors.message && <p className="mt-1 text-[13px] text-blood">{errors.message}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="ticket group mt-8 inline-flex items-center gap-3 bg-blood px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-linen transition-colors hover:bg-blood-deep"
                >
                  Send my order
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

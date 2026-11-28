"use client";

import { useEffect, useState } from "react";
import { hours } from "./data";

export type ShopStatus = {
  open: boolean;
  today: number;
  month: number;
  line: string;
};

function londonNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    month: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) + Number(get("minute")) / 60, month: Number(get("month")) - 1 };
}

const fmt = (h: number) => (h === 12 ? "12pm" : h > 12 ? `${h - 12}pm` : `${h}am`);

export function computeStatus(): ShopStatus {
  const { day, hour, month } = londonNow();
  const t = hours[day];
  if (t.open !== null && t.close !== null && hour >= t.open && hour < t.close) {
    return { open: true, today: day, month, line: `Open now · until ${fmt(t.close)}` };
  }
  if (t.open !== null && hour < t.open) {
    return { open: false, today: day, month, line: `Closed · opens at ${fmt(t.open)} today` };
  }
  let next = (day + 1) % 7;
  while (hours[next].open === null) next = (next + 1) % 7;
  const when = next === (day + 1) % 7 ? "tomorrow" : hours[next].day;
  return { open: false, today: day, month, line: `Closed · opens ${when} at ${fmt(hours[next].open!)}` };
}

export function useShopStatus() {
  const [status, setStatus] = useState<ShopStatus | null>(null);
  useEffect(() => {
    const tick = () => setStatus(computeStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

"use client";
import { useEffect, useState } from "react";
import { inr } from "@/content/products";

/** Remembers a value in this browser only. Nothing leaves the device. */
function useSaved<T>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) setValue(JSON.parse(s));
    } catch { /* storage blocked: the tool still works for this visit */ }
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* as above */ }
  }, [key, value, ready]);
  return [value, setValue] as const;
}

const Bar = ({ value, label }: { value: number; label: string }) => (
  <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} className="pressed h-3 overflow-hidden rounded-full">
    <div className="h-full rounded-full bg-wine transition-[width] duration-700 ease-out" style={{ width: `${Math.min(value, 100)}%` }} />
  </div>
);
const Actions = ({ onReset }: { onReset: () => void }) => (
  <div className="no-print mt-10 flex flex-wrap gap-3">
    <button type="button" className="btn btn-primary" onClick={() => window.print()}>Print or save as PDF</button>
    <button type="button" className="btn btn-ghost" onClick={onReset}>Start over</button>
  </div>
);
const Tick = () => <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden><path d="m4 10.5 4 4 8-9" /></svg>;

export function Checklist({ id, groups }: { id: string; groups: { title: string; items: string[] }[] }) {
  const [done, setDone] = useSaved<string[]>(`ag-${id}`, []);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const count = groups.flatMap((g) => g.items).filter((i) => done.includes(i)).length;
  return (
    <div>
      <p className="mb-3 font-semibold" aria-live="polite">{count === total ? "All done. That's a solid foundation." : `${count} of ${total} done`}</p>
      <Bar value={(count / total) * 100} label="Checklist progress" />
      {groups.map((g) => (
        <fieldset key={g.title} className="mt-12">
          <legend className="h-md font-display font-semibold tracking-tight">{g.title}</legend>
          {g.items.map((item) => (
            <label key={item} className="flex cursor-pointer items-start gap-4 border-b border-ink/12 py-4">
              <input type="checkbox" className="peer sr-only" checked={done.includes(item)} onChange={() => setDone(done.includes(item) ? done.filter((d) => d !== item) : [...done, item])} />
              <span className="raised mt-0.5 grid size-7 shrink-0 place-items-center rounded-md text-transparent transition-colors peer-checked:bg-wine peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"><Tick /></span>
              <span className="transition-opacity peer-checked:opacity-55">{item}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <Actions onReset={() => setDone([])} />
    </div>
  );
}

const lines: [string, string[]][] = [
  ["Essentials", ["Rent or home loan", "Groceries", "Bills and recharge", "Transport", "Family support"]],
  ["Lifestyle", ["Eating out", "Shopping", "Entertainment"]],
  ["Future", ["Savings", "Investments", "Extra loan payments"]],
];
export function Budget() {
  const [v, setV] = useSaved<Record<string, string>>("ag-budget", {});
  const num = (k: string) => Number(v[k]) || 0;
  const income = num("income");
  const sums = lines.map(([, items]) => items.reduce((n, i) => n + num(i), 0));
  const left = income - sums.reduce((a, b) => a + b, 0);
  const input = (k: string, label: string) => (
    <label key={k} className="flex items-center justify-between gap-4 py-2">
      <span>{label}</span>
      <span className="pressed flex w-40 shrink-0 items-center rounded-md px-3 focus-within:outline-2 focus-within:outline-wine">
        <span aria-hidden className="opacity-60">₹</span>
        <input inputMode="numeric" value={v[k] || ""} placeholder="0" onChange={(e) => setV({ ...v, [k]: e.target.value.replace(/\D/g, "").slice(0, 9) })} className="h-12 w-full bg-transparent pl-2 text-right text-base tabular-nums outline-none placeholder:text-ink/60" />
      </span>
    </label>
  );
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <div className="border-b border-ink/15 pb-6 text-lg font-semibold">{input("income", "Monthly take-home income")}</div>
        {lines.map(([title, items]) => (
          <fieldset key={title} className="mt-9">
            <legend className="mb-2 font-display text-xl font-semibold">{title}</legend>
            {items.map((i) => input(i, i))}
          </fieldset>
        ))}
        <Actions onReset={() => setV({})} />
      </div>
      <div className="raised rounded-xl p-7 lg:sticky lg:top-28 sm:p-9">
        <p className="font-semibold">{left < 0 ? "Over budget by" : "Left to assign"}</p>
        <p aria-live="polite" className={`mt-1 font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-tight font-semibold tracking-tight tabular-nums ${left < 0 ? "text-wine" : ""}`}>{inr(Math.abs(left))}</p>
        <div className="mt-8 space-y-6">
          {lines.map(([title], i) => {
            const pct = income ? (sums[i] / income) * 100 : 0;
            return (
              <div key={title}>
                <p className="mb-2 flex justify-between text-[0.95rem]"><span className="font-semibold">{title}</span><span className="tabular-nums">{inr(sums[i])}{income > 0 && `, ${Math.round(pct)}%`}</span></p>
                <Bar value={pct} label={`${title}, share of income`} />
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-[0.95rem] text-ink/75">A common starting point is about 50% essentials, 30% lifestyle and 20% future. Treat it as a reference and adjust it to your own costs.</p>
      </div>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export function Tracker({ habits }: { habits: string[] }) {
  const [s, setS] = useSaved<{ names: string[]; on: string[] }>("ag-tracker", { names: habits, on: [] });
  return (
    <div>
      <p className="mb-3 font-semibold" aria-live="polite">{s.on.length} of {habits.length * 7} this week</p>
      <Bar value={(s.on.length / (habits.length * 7)) * 100} label="Week progress" />
      <div className="mt-10 space-y-9">
        {s.names.map((name, h) => (
          <div key={h} className="grid items-center gap-4 lg:grid-cols-[1fr_auto]">
            <input aria-label={`Habit ${h + 1}`} value={name} maxLength={60} onChange={(e) => setS({ ...s, names: s.names.map((n, i) => (i === h ? e.target.value : n)) })} className="h-12 w-full border-b border-ink/20 bg-transparent text-lg font-semibold outline-none focus:border-wine" />
            <div className="grid grid-cols-7 gap-1.5 sm:gap-3">
              {days.map((d, i) => {
                const k = `${h}-${i}`, on = s.on.includes(k);
                return <button key={d} type="button" aria-pressed={on} aria-label={`${name || `Habit ${h + 1}`}, ${d}`} onClick={() => setS({ ...s, on: on ? s.on.filter((x) => x !== k) : [...s.on, k] })} className={`h-13 rounded-md text-sm font-semibold transition-colors sm:w-14 ${on ? "bg-wine text-white" : "raised text-ink/75"}`}>{d}</button>;
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-ink/70">Rename any habit by typing over it. Everything is saved in this browser only.</p>
      <Actions onReset={() => setS({ names: habits, on: [] })} />
    </div>
  );
}

"use client";
import { useId, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { forms, isEmail, validate, type FormKind } from "@/lib/forms";

type State = "idle" | "sending" | "sent" | "email";

const Trap = () => <input type="text" name="nickname" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />;

async function post(url: string, body: object) {
  // No server on a static host: go straight to the ready-written email.
  if (process.env.NEXT_PUBLIC_STATIC) return { status: 503, ok: false, message: undefined, errors: undefined };
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, ok: res.ok && data.ok === true, message: data.message as string | undefined, errors: data.errors as Record<string, string> | undefined };
}

export function EnquiryForm({ kind, button }: { kind: FormKind; button: string }) {
  const id = useId();
  const ref = useRef<HTMLFormElement>(null);
  const { fields, subject } = forms[kind];
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const [mail, setMail] = useState("");

  const show = (e: Record<string, string>) => {
    setErrors(e);
    const first = fields.find((f) => e[f.name]);
    if (first) (ref.current?.elements.namedItem(first.name) as HTMLElement | null)?.focus();
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { values, errors, ok } = validate(fields, data);
    setNote("");
    show(errors);
    if (!ok) return;
    setState("sending");
    // Prepared up front, so a message is never lost if sending fails.
    setMail(`mailto:${site.email}?subject=${encodeURIComponent(`${subject}: ${values.company || values.name}`)}&body=${encodeURIComponent(fields.map((f) => `${f.label}: ${values[f.name] || "-"}`).join("\n"))}`);
    try {
      const r = await post("/api/enquiries", { ...data, kind });
      if (r.ok) return setState("sent");
      if (r.errors) { setState("idle"); return show(r.errors); }
      if (r.status === 429) { setState("idle"); return setNote(r.message!); }
    } catch { /* offline: fall through to email */ }
    setState("email");
  }

  if (state === "sent")
    return (
      <div role="status" className="border-t border-current/20 pt-8">
        <h3 className="h-md">Your message is on its way.</h3>
        <p className="mt-3 max-w-[48ch] opacity-75">Replies come from {site.email}, so keep an eye on your inbox.</p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setState("idle")}>Send another message</button>
      </div>
    );

  return (
    <form ref={ref} onSubmit={submit} noValidate className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Trap />
      {fields.map((f) => {
        const fid = `${id}-${f.name}`, err = errors[f.name];
        const shared = {
          id: fid, name: f.name, required: f.required, autoComplete: f.autoComplete, className: "field",
          "aria-invalid": err ? true : undefined,
          "aria-describedby": [f.hint && `${fid}-h`, err && `${fid}-e`].filter(Boolean).join(" ") || undefined,
          onChange: () => err && setErrors(({ [f.name]: _, ...rest }) => rest),
        };
        return (
          <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
            <label htmlFor={fid} className="mb-2 block font-semibold">{f.label}</label>
            {f.type === "textarea" ? <textarea {...shared} maxLength={f.max} rows={5} /> :
              f.type === "select" ? (
                <select {...shared} defaultValue=""><option value="" disabled>Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
              ) : <input {...shared} maxLength={f.max} type={f.type || "text"} />}
            {f.hint && <p id={`${fid}-h`} className="mt-1.5 text-sm opacity-70">{f.hint}</p>}
            {err && <p id={`${fid}-e`} className="mt-1.5 text-sm font-bold">{err}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2" aria-live="polite">
        {state === "email" ? (
          <div className="border border-current/30 p-5">
            <p className="font-semibold">This form couldn't send your message.</p>
            <p className="mt-1 opacity-80">Everything you typed is ready in an email to {site.email}.</p>
            <a href={mail} className="btn btn-primary mt-4">Open it in your email app</a>
          </div>
        ) : (
          <button className="btn btn-primary w-full sm:w-auto" disabled={state === "sending"}>{state === "sending" ? "Sending…" : button}</button>
        )}
        {note && <p className="mt-3 font-semibold">{note}</p>}
      </div>
    </form>
  );
}

export function SubscribeForm({ label = "Email address", button = "Subscribe", source = "Newsletter" }: { label?: string; button?: string; source?: string }) {
  const id = useId();
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!isEmail(data.email.trim())) { setError("Enter a full email address, like name@example.com."); return input.current?.focus(); }
    setError("");
    setState("sending");
    try {
      const r = await post("/api/subscribe", data);
      if (r.ok) return setState("sent");
      if (r.status === 429 || r.status === 422) { setState("idle"); return setError(r.message!); }
    } catch { /* offline */ }
    setState("email");
  }

  if (state === "sent") return <p role="status" className="text-lg font-semibold">You're subscribed. New lessons and resources will come to your inbox.</p>;
  if (state === "email")
    return (
      <div role="status">
        <p className="font-semibold">Sign-up isn't available right now.</p>
        <p className="mt-1">Send a short note to <a className="link font-semibold" href={`mailto:${site.email}?subject=${encodeURIComponent(`Add me to the list: ${source}`)}`}>{site.email}</a> and you'll be added.</p>
      </div>
    );
  return (
    <form onSubmit={submit} noValidate className="relative">
      <Trap />
      <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input ref={input} id={id} name="email" type="email" autoComplete="email" required placeholder="name@example.com" className="field placeholder:text-current placeholder:opacity-55 sm:flex-1" aria-invalid={error ? true : undefined} aria-describedby={`${id}-n`} />
        <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Subscribing…" : button}</button>
      </div>
      <p id={`${id}-n`} aria-live="polite" className={`mt-2.5 text-sm ${error ? "font-bold" : "opacity-70"}`}>{error || "Occasional and useful. Unsubscribe whenever you like."}</p>
    </form>
  );
}

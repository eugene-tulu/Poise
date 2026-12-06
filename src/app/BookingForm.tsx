"use client";

import { useMemo, useState } from "react";

/* TODO (sell step): replace with Poise & Dash's real WhatsApp number, e.g. "2547XXXXXXXX" */
const WHATSAPP_NUMBER = "254700000000";

type EventType = "Wedding" | "Traditional wedding" | "Baby shower" | "Birthday / milestone" | "Corporate / other";

const EVENT_TYPES: EventType[] = [
  "Wedding",
  "Traditional wedding",
  "Baby shower",
  "Birthday / milestone",
  "Corporate / other",
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState<EventType>("Wedding");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("50–100");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const message = useMemo(() => {
    const lines = [
      `Hello Poise & Dash Events KE, I'd like to check my date.`,
      ``,
      `Name: ${name || "—"}`,
      `Event: ${type}`,
      `Date: ${date || "Flexible — let's discuss"}`,
      `Guests: ${guests}`,
      note ? `Details: ${note}` : ``,
    ].filter(Boolean);
    return lines.join("\n");
  }, [name, type, date, guests, note]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const inputCls =
    "w-full rounded-lg border border-[#d8c49a] bg-white/80 px-4 py-3 text-[15px] text-[#1a1512] placeholder:text-[#8a7a5c] outline-none focus:border-[#b8912f] focus:ring-2 focus:ring-[#b8912f]/25";
  const labelCls = "block text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#977422]";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#e9d9b0] bg-white/70 p-6 shadow-[0_20px_60px_rgba(151,116,34,0.12)] backdrop-blur sm:p-8">
      <p className="font-script text-3xl text-[#b8912f]">Check your date</p>
      <p className="mt-1 font-sans text-sm text-[#6b5d45]">
        Two minutes. No deposit to enquire — Joy replies personally, usually the same day.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>Your name</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Wanjiru Kamau" className={`${inputCls} mt-2`} />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone / WhatsApp</label>
          <input id="phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07xx xxx xxx" className={`${inputCls} mt-2`} />
        </div>
        <div>
          <label htmlFor="type" className={labelCls}>What are we planning?</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value as EventType)} className={`${inputCls} mt-2`}>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date" className={labelCls}>Event date</label>
          <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`${inputCls} mt-2`} />
        </div>
        <div className="sm:col-span-2">
          <span className={labelCls}>Roughly how many guests?</span>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Guest count">
            {["Under 50", "50–100", "100–250", "250+"].map((g) => (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={guests === g}
                onClick={() => setGuests(g)}
                className={`rounded-full border px-4 py-2 font-sans text-sm transition ${
                  guests === g
                    ? "border-[#b8912f] bg-[#b8912f] text-white"
                    : "border-[#d8c49a] bg-white/80 text-[#6b5d45] hover:border-[#b8912f]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="note" className={labelCls}>Anything we should know? <span className="normal-case tracking-normal text-[#8a7a5c]">(optional)</span></label>
          <textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Venue so far, theme, what worries you most…" className={`${inputCls} mt-2 resize-none`} />
        </div>
      </div>

      <button type="submit" className="mt-6 w-full rounded-full bg-[#1a1512] px-6 py-4 font-sans text-sm font-semibold tracking-[0.14em] uppercase text-white transition hover:bg-[#b8912f]">
        Send enquiry on WhatsApp →
      </button>
      <p className="mt-3 text-center font-sans text-xs text-[#8a7a5c]">
        Opens WhatsApp with your details pre-filled. Prefer to just talk?{" "}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#977422] underline underline-offset-2">Message us directly</a>
      </p>
      {sent && (
        <p className="mt-4 rounded-lg bg-[#fdf3d7] px-4 py-3 font-sans text-sm text-[#6b5516]" role="status">
          Karibu — we&apos;ve opened WhatsApp for you. If nothing popped up, tap “Message us directly” above.
        </p>
      )}
    </form>
  );
}

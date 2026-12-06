import BookingForm from "./BookingForm";

/*
  Positioning (Chris Do): don't sell "event planning" (a commodity everyone claims).
  Sell one owned idea: a day you get to *attend* instead of manage.
  Joy is the product; the team is the proof. Category: seamless.
  Reframe (Rory Sutherland): nobody wants vendors managed. They want to be
  present — to laugh, to cry, to not be found behind the catering tent.
  Also: the fearful purchase. Weddings aren't bought on features, they're bought
  on "what if it rains / runs late / falls apart" — so the copy de-risks, in the
  client's own words, before it promises anything.
*/

const services = [
  {
    title: "Weddings & traditional weddings",
    body: "Full planning and day-of coordination, from the committee meetings to the last dance — including the ruracio and church ceremony days Kenyan couples actually juggle.",
  },
  {
    title: "Day-of coordination",
    body: "Already planned it yourself? We run the day: vendors, timeline, guests, hiccups. You just show up — in time, and unhurried.",
  },
  {
    title: "Bridal assistance",
    body: "A dedicated assistant glued to the bride's side — bustles, touch-ups, water, tissues, and the hundred small rescues nobody photographs but everybody remembers.",
  },
  {
    title: "Baby showers & milestones",
    body: "Intimate celebrations with the same obsession: beautiful, on time, and over before anyone's feet hurt.",
  },
];

const faqs = [
  {
    q: "How much does it cost?",
    a: "It depends on the size of your day and how much of it you hand over — so no rates on a webpage, because a price without your context would just be a guess. Tell us your date and guest count below and Joy will reply with honest guidance. As one client put it: \u201cJoy has undercharged us and overdelivered.\u201d",
  },
  {
    q: "We haven't booked a venue yet. Is that a problem?",
    a: "Not at all — it's normal. We can help you shortlist venues that fit your guest count and budget, and we'll tell you plainly which ones run their day well and which ones don't.",
  },
  {
    q: "What if something goes wrong on the day?",
    a: "Something always tries to. Rain, a late vendor, a missing fork — seamless doesn't mean nothing happens, it means you never hear about it. One bride wrote that we \u201cflew in like superman to salvage the thing\u201d in the weather. You'll just feel like the day worked.",
  },
  {
    q: "How far ahead should we book?",
    a: "2027 dates are open now, and good Saturdays go first. But if your date is sooner, ask anyway — we've been brought in at the last minute and still pulled it off.",
  },
  {
    q: "Do you only do weddings?",
    a: "Weddings and traditional celebrations are our heartland, plus baby showers and milestone birthdays. If it's a day people will remember, talk to us.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ── Header ─────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#e9d9b0]/80 bg-[#fdf8f0]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <a href="#top" className="shrink-0 leading-none">
            <span className="font-serif text-lg whitespace-nowrap tracking-wide md:text-xl lg:text-2xl">
              POISE <span className="gold-text font-script text-2xl md:text-3xl lg:text-4xl">&amp;</span> DASH
            </span>
            <span className="mt-1 block font-sans text-[9px] tracking-[0.42em] text-[#977422]">EVENTS KE</span>
          </a>
          <nav className="hidden items-center gap-6 font-sans text-[12px] font-medium tracking-[0.12em] whitespace-nowrap uppercase text-[#6b5d45] lg:flex lg:gap-8 lg:text-[13px] lg:tracking-[0.14em]">
            <a href="#seamless" className="hover:text-[#977422]">The day</a>
            <a href="#services" className="hover:text-[#977422]">Services</a>
            <a href="#love" className="hover:text-[#977422]">Kind words</a>
            <a href="#faq" className="hover:text-[#977422]">Questions</a>
          </nav>
          <a href="#book" className="shrink-0 rounded-full border border-[#b8912f] bg-[#b8912f] px-4 py-2.5 font-sans text-[12px] font-semibold tracking-[0.1em] whitespace-nowrap uppercase text-white transition hover:bg-[#977422] md:px-5 md:text-[13px] md:tracking-[0.12em]">
            Check your date
          </a>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────── */}
      <section id="top" className="silk relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 text-center sm:px-8 sm:pt-24">
          <p className="font-sans text-[11px] font-semibold tracking-[0.4em] uppercase text-[#977422]">
            Nairobi · Kenya — bookings open for 2027
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-5xl leading-[1.05] font-medium sm:text-7xl">
            You should be a guest
            <br />
            at your own <span className="gold-text italic">wedding.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-xl leading-relaxed text-[#4a3f30] sm:text-2xl">
            Everyone else at your wedding gets to enjoy it. We make sure you do too —
            we run the day behind the scenes, so you can be present for every moment of it.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#book" className="rounded-full bg-[#1a1512] px-8 py-4 font-sans text-sm font-semibold tracking-[0.14em] uppercase text-white transition hover:bg-[#977422]">
              Check your date
            </a>
            <a href="#love" className="rounded-full border border-[#b8912f] px-8 py-4 font-sans text-sm font-semibold tracking-[0.14em] uppercase text-[#977422] transition hover:bg-[#b8912f] hover:text-white">
              Read what couples say
            </a>
          </div>
          <p className="mt-6 font-script text-3xl text-[#b8912f]">Delivering seamless events.</p>

          <div className="gold-rule mx-auto mt-14 max-w-md" />
          <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-3">
            {[
              { k: "Easy to work with", icon: "✓" },
              { k: "Prompt & time conscious", icon: "◷" },
              { k: "Keen attention to detail", icon: "◆" },
            ].map((x) => (
              <div key={x.k} className="flex flex-col items-center gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b8912f] text-lg text-[#b8912f]">{x.icon}</span>
                <span className="font-sans text-sm font-medium text-[#4a3f30]">{x.k}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 font-sans text-xs tracking-wide text-[#8a7a5c]">
            The words our clients use — not ours. (Proof below.)
          </p>
        </div>
      </section>

      {/* ── The reframe ────────────────────────── */}
      <section id="seamless" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-script text-4xl text-[#b8912f]">the honest truth</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-medium sm:text-5xl">
              Most couples don&apos;t remember their planning committee meetings.
            </h2>
            <p className="mt-6 font-serif text-lg leading-relaxed text-[#4a3f30]">
              They remember whether they got to eat. Whether they heard their own vows
              without wondering if the DJ had arrived. Whether, at the end of the day,
              they felt married — or merely managed.
            </p>
            <p className="mt-4 font-serif text-lg leading-relaxed text-[#4a3f30]">
              That&apos;s the job. Not décor. Not timelines on a spreadsheet.
              <em className="text-[#977422]"> Presence</em> — yours, for your own day.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e9d9b0] bg-white/70 p-8 shadow-[0_20px_60px_rgba(151,116,34,0.10)]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#977422]">What “seamless” actually means</p>
            <ul className="mt-6 space-y-5">
              {[
                ["You never chase a vendor.", "We do — before, during, and after. If the cake is late, you're the last to know."],
                ["Nothing waits on you.", "Seating questions, running orders, the missing fork: handled on the spot, not escalated to the bride in her dress."],
                ["The day ends on time.", "Because someone's watching the clock so you don't have to. Prompt and time conscious — their words, again."],
              ].map(([t, b]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 text-[#b8912f]">✦</span>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1a1512]">{t}</p>
                    <p className="mt-1 font-serif text-[15px] leading-relaxed text-[#6b5d45]">{b}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-[#e9d9b0] pt-5 font-script text-2xl text-[#977422]">
              …so the only thing you have to do on your wedding day is get married.
            </p>
          </div>
        </div>
      </section>

      {/* ── Services ───────────────────────────── */}
      <section id="services" className="scroll-mt-24 bg-[#1a1512] py-20 text-[#fdf8f0]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-center font-script text-4xl text-[#d4af5a]">how we can carry it</p>
          <h2 className="mt-3 text-center font-serif text-4xl font-medium sm:text-5xl">Services</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center font-serif text-lg text-[#cbbd9d]">
            Four ways in, depending on how much of the day you want to hand over.
            Most couples start with a conversation, not a package.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {services.map((s, i) => (
              <article key={s.title} className="rounded-2xl border border-[#b8912f]/30 bg-white/[0.04] p-8 transition hover:border-[#b8912f]/70">
                <p className="font-serif text-sm tracking-[0.3em] text-[#d4af5a]">0{i + 1}</p>
                <h3 className="mt-3 font-serif text-2xl font-medium">{s.title}</h3>
                <p className="mt-3 font-serif leading-relaxed text-[#d8cdb2]">{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center font-sans text-sm text-[#cbbd9d]">
            Not sure which you need? That&apos;s exactly what the first call is for.{" "}
            <a href="#book" className="font-semibold text-[#e9d9b0] underline underline-offset-4 hover:text-white">Start there →</a>
          </p>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────── */}
      <section id="love" className="silk scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-center font-script text-4xl text-[#b8912f]">real client, real experience</p>
          <h2 className="mt-3 text-center font-serif text-4xl font-medium sm:text-5xl">Kind words</h2>

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-[#e9d9b0] bg-white/80 p-8 shadow-[0_20px_60px_rgba(151,116,34,0.12)] sm:p-12">
            <p className="font-serif text-6xl leading-none text-[#b8912f]">“</p>
            <blockquote className="-mt-4 font-serif text-xl leading-relaxed text-[#2b2118] sm:text-2xl sm:leading-relaxed">
              I wonder how we would have been able to pull it off without you guys…
              We brought you in last minute and you still went above and beyond my
              expectations. It was almost as if you owned the day and took delicate
              care of it. Oh, and the weather did its thing — and I saw you fly in
              like superman to salvage the thing.
            </blockquote>
            <p className="mt-5 font-serif text-lg leading-relaxed text-[#4a3f30]">
              All in all, I remember my husband mentioning, <em>“Joy has undercharged
              us and overdelivered.”</em> And I felt so fortunate — you were literally
              the only service provider we tipped for a job well done.
            </p>
            <div className="gold-rule mt-8" />
            <p className="mt-5 font-sans text-sm font-semibold tracking-[0.18em] uppercase text-[#977422]">
              What did you love most?
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#4a3f30]">
              “You are easy to work with, prompt, time conscious, and have a keen attention to detail.”
            </p>
            <p className="mt-6 font-script text-3xl text-[#b8912f]">With gratitude — a Poise &amp; Dash bride ♡</p>
          </div>

          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#e9d9b0] bg-white/80 p-8 sm:p-10">
            <p className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#977422]">Martha &amp; Alfred — traditional wedding</p>
            <p className="mt-4 font-serif text-lg leading-relaxed text-[#2b2118]">
              “I loved having Joy and her team onboard. They went above and beyond my
              expectations. My traditional wedding went very seamless and everything
              worked out perfectly. If you need an event planner who is diligent and
              attentive to details, she is your go-to person.”
            </p>
            <p className="mt-4 font-serif italic text-[#6b5d45]">
              Favourite part? “Your team was very efficient, diligent, attentive to
              details and very proactive.”
            </p>
            <p className="mt-5 font-script text-2xl text-[#b8912f]">Thanks, Martha &amp; Alfred ♡</p>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────── */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-20 sm:px-8">
        <p className="text-center font-script text-4xl text-[#b8912f]">before you ask</p>
        <h2 className="mt-3 text-center font-serif text-4xl font-medium sm:text-5xl">Questions, answered plainly</h2>
        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-[#e9d9b0] bg-white/70 px-6 py-5 open:bg-white">
              <summary className="cursor-pointer list-none font-serif text-xl font-medium text-[#1a1512] marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="float-right text-[#b8912f] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 font-serif leading-relaxed text-[#4a3f30]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Booking ────────────────────────────── */}
      <section id="book" className="silk scroll-mt-24 border-t border-[#e9d9b0] py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="font-script text-4xl text-[#b8912f]">2027 bookings now open</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-medium sm:text-5xl">
              Let&apos;s make your special moments unforgettable.
            </h2>
            <p className="mt-5 font-serif text-lg leading-relaxed text-[#4a3f30]">
              Dates are held first come, first served — and the good Saturdays go
              early. Send a quick enquiry and we&apos;ll confirm whether yours is free,
              with no obligation and no deposit to ask.
            </p>
            <ul className="mt-8 space-y-4 font-serif text-[17px] text-[#4a3f30]">
              {[
                "Joy replies personally — not a sales team, not a bot.",
                "Honest guidance on budget, even if we're not the right fit.",
                "Venues, vendors and timelines explained in plain language.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 text-[#b8912f]">✦</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-script text-3xl text-[#977422]">Book your date early ♡</p>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* ── Footer ─────────────────────────────── */}
      <footer className="bg-[#1a1512] py-12 text-center text-[#fdf8f0]">
        <p className="font-serif text-2xl">
          POISE <span className="font-script text-4xl text-[#d4af5a]">&amp;</span> DASH
        </p>
        <p className="mt-1 font-sans text-[10px] tracking-[0.42em] text-[#cbbd9d]">EVENTS KE</p>
        <p className="mt-4 font-script text-2xl text-[#d4af5a]">Delivering seamless events.</p>
        <p className="mt-6 font-sans text-sm text-[#cbbd9d]">
          Nairobi, Kenya ·{" "}
          <a href="#book" className="underline underline-offset-4 hover:text-white">Check your date</a>
          {" · "}
          <a href="https://www.instagram.com/poiseanddashke" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">@poiseanddashke</a>
        </p>
        <p className="mt-2 font-sans text-xs text-[#8a7a5c]">
          © 2026 Poise &amp; Dash Events KE. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

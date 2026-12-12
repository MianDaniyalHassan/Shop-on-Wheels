import { useState } from "react";
import {
  LuSearch, LuBadgeCheck, LuReceipt, LuShieldCheck, LuWrench, LuArrowRight, LuCheck, LuListChecks, LuCalendarCheck, LuMapPin,
} from "react-icons/lu";
import { ISSUES, TECHNICIANS, VISITS } from "../data.js";
import { go } from "../router.js";
import { liveRating, useStore } from "../store.jsx";
import { ISSUE_ICONS, LogoMark, PriceSlip, TechCard, ThemeToggle } from "../components/ui.jsx";
import { breakdown, quoteFor, rs } from "../pricing.js";

const POPULAR = ["screen", "battery", "charging", "water"];

function HeroVisual() {
  const ex = breakdown(quoteFor(TECHNICIANS[0], "screen", "samsung-a15"), "shop");
  const steps = [["Booked", 1], ["Confirmed", 1], ["Phone received", 1], ["Repairing", 2], ["Ready", 0], ["Completed", 0]];
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="ring" />
      <div className="mock-phone">
        <div className="mock-notch" />
        <div className="mock-screen">
          <div className="mock-top"><span className="mono">SOW-2481</span><span className="status">Repairing</span></div>
          <div className="mock-title">Screen repair</div>
          <div className="mock-sub">Samsung Galaxy A15 · Today, 4:00 pm</div>
          <div className="mock-tech">
            <div className="avatar" style={{ width: 36, height: 36, fontSize: 12, borderRadius: 10 }}>UT</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 4 }}>Usman Tariq<LuBadgeCheck style={{ width: 14, height: 14, color: "var(--brand-ink)" }} /></div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>Tariq Mobile Care · Hafeez Center</div>
            </div>
          </div>
          <ol className="mock-tl">
            {steps.map(([l, s]) => (
              <li key={l} className={s === 1 ? "done" : s === 2 ? "now" : ""}>
                <span className="d">{s === 1 && <LuCheck />}</span>{l}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="float-slip">
        <PriceSlip b={ex} title="Repair slip" lines={{ sub: "Screen · Galaxy A15" }} />
      </div>
      <div className="float-chip">
        <LuShieldCheck />
        <div><b>90-day warranty</b><span>on this repair</span></div>
      </div>
    </div>
  );
}

export default function Home() {
  const { state } = useStore();
  const [q, setQ] = useState("");
  const top = [...TECHNICIANS].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const ex = breakdown(quoteFor(TECHNICIANS[0], "screen", "samsung-a15"), "shop");

  const submit = (e) => {
    e.preventDefault();
    const text = q.trim().toLowerCase();
    const hit = ISSUES.find((i) => text && (i.label.toLowerCase().includes(text) || i.long.toLowerCase().includes(text) || text.includes(i.id)));
    go(hit ? `/find?issue=${hit.id}` : `/find${text ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };

  return (
    <main className="home">
      {/* ---------- hero ---------- */}
      <section className="hero-band">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="mobile-brand">
              <a className="logo" href="#/" aria-label="Shop on Wheels home"><LogoMark /><span className="logo-name">Shop on Wheels</span></a>
              <span className="row" style={{ gap: 4 }}><span className="demo-tag">Demo</span><ThemeToggle /></span>
            </div>
            <p className="hero-kicker mono"><LuMapPin aria-hidden="true" />Verified phone repair · Lahore</p>
            <h1 className="hero-title">Phone repair you can <span className="hl">trust</span>, with the price fixed before you book</h1>
            <p className="hero-sub">Compare ID-verified technicians near you, see the full price upfront, and get a warranty slip on every repair.</p>

            <form className="search hero-search" onSubmit={submit} role="search">
              <LuSearch aria-hidden="true" />
              <label htmlFor="q" className="sr-only">What's wrong with your phone?</label>
              <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cracked screen, battery…" enterKeyHint="search" autoComplete="off" />
              <button className="btn btn-primary btn-sm" type="submit">Search</button>
            </form>
            <div className="hero-chips">
              <span className="muted-light">Popular:</span>
              {POPULAR.map((id) => {
                const i = ISSUES.find((x) => x.id === id);
                return <a key={id} href={`#/find?issue=${id}`} className="hero-chip">{i.label}</a>;
              })}
            </div>
            <div className="hero-proof">
              <span><LuBadgeCheck aria-hidden="true" />8 verified technicians</span>
              <span><LuShieldCheck aria-hidden="true" />Warranty up to 90 days</span>
              <span><LuReceipt aria-hidden="true" />From {rs(VISITS[0].fee)} booking fee</span>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* ---------- problem stats ---------- */}
      <section className="wrap home-section">
        <div className="home-head">
          <h2>Why trust is the real repair problem</h2>
          <p className="sub">We asked 63 people in Lahore about their last phone repair.</p>
        </div>
        <div className="stat-grid">
          <div className="stat"><div className="stat-num">84.1%</div><p>weren't sure an unfamiliar repairer was honest</p></div>
          <div className="stat"><div className="stat-num">23 of 63</div><p>got fake parts, invented faults or a damaged phone</p></div>
          <div className="stat"><div className="stat-num">2.81<small>/5</small></div><p>satisfaction with finding a repairer they trust</p></div>
          <div className="stat stat-accent"><div className="stat-num">81%</div><p>would pay a small fee for a repair they can trust</p></div>
        </div>
        <p className="source mono">Source: Shop on Wheels customer survey, n = 63</p>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="wrap home-section">
        <div className="home-head">
          <h2>How it works</h2>
          <p className="sub">Four steps, and you know the price before your phone leaves your hand.</p>
        </div>
        <ol className="how-grid">
          {[
            [LuListChecks, "Choose the problem", "Screen, battery, charging, water damage and more"],
            [LuBadgeCheck, "Compare verified technicians", "Ratings from real bookings, distance and next free slot"],
            [LuReceipt, "Book with a fixed price", "Quote plus booking fee, agreed before the repair starts"],
            [LuCalendarCheck, "Track it and keep the warranty", "Follow each step, then rate the technician"],
          ].map(([Icon, t, d], i) => (
            <li key={t} className="how">
              <span className="how-n mono">0{i + 1}</span>
              <span className="how-ic"><Icon aria-hidden="true" /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- problems ---------- */}
      <section className="wrap home-section" aria-labelledby="issues-h">
        <div className="home-head row between">
          <h2 id="issues-h">What needs fixing?</h2>
          <a className="link" href="#/find">All technicians<LuArrowRight aria-hidden="true" style={{ width: 16, height: 16, marginLeft: 4 }} /></a>
        </div>
        <div className="issue-grid">
          {ISSUES.map((i) => {
            const Icon = ISSUE_ICONS[i.id];
            return (
              <a key={i.id} className="issue" href={`#/find?issue=${i.id}`}>
                <span className="ic"><Icon aria-hidden="true" /></span>
                <span>{i.label}</span>
                <span className="issue-long">{i.long}</span>
              </a>
            );
          })}
        </div>
      </section>

      {/* ---------- price slip ---------- */}
      <section className="wrap home-section">
        <div className="price-grid">
          <div>
            <h2>The price is fixed before you book</h2>
            <p className="sub" style={{ marginTop: 8 }}>No invented faults at the counter. You see the technician's quote and our booking fee, and that's what you pay.</p>
            <dl className="kv-list" style={{ marginTop: 20 }}>
              <div><dt>You pay</dt><dd>Technician quote + booking fee</dd></div>
              <div><dt>Technician keeps</dt><dd>90% of the quote</dd></div>
              <div><dt>Shop on Wheels keeps</dt><dd>Booking fee + 10%</dd></div>
            </dl>
            <div className="fee-row">
              {VISITS.map((v) => (
                <div key={v.id} className="fee"><span>{v.label}</span><b className="mono">{rs(v.fee)}</b></div>
              ))}
            </div>
          </div>
          <div className="price-slip-wrap">
            <PriceSlip b={ex} title="Example repair slip" lines={{ sub: "Screen · Samsung Galaxy A15 · Tariq Mobile Care" }} warranty="90-day warranty · tested compatible part · shop visit" />
          </div>
        </div>
      </section>

      {/* ---------- trust ---------- */}
      <section className="wrap home-section" aria-labelledby="trust-h">
        <div className="home-head row between">
          <h2 id="trust-h">How we keep it honest</h2>
          <a className="link" href="#/verify">Our checks<LuArrowRight aria-hidden="true" style={{ width: 16, height: 16, marginLeft: 4 }} /></a>
        </div>
        <div className="trust-grid">
          <div className="card card-pad trust-card">
            <span className="ic"><LuBadgeCheck aria-hidden="true" /></span>
            <h3>Verified in person</h3>
            <p>CNIC checked, shop visited and a test repair watched before anyone is listed</p>
          </div>
          <div className="card card-pad trust-card">
            <span className="ic"><LuReceipt aria-hidden="true" /></span>
            <h3>Parts written down</h3>
            <p>Original or tested compatible part, named on your slip so it can't be swapped</p>
          </div>
          <div className="card card-pad trust-card">
            <span className="ic"><LuShieldCheck aria-hidden="true" /></span>
            <h3>Warranty and real reviews</h3>
            <p>Every repair gets a warranty slip, and only customers who booked can review</p>
          </div>
        </div>
      </section>

      {/* ---------- technicians ---------- */}
      <section className="wrap home-section" aria-labelledby="top-h">
        <div className="home-head row between">
          <h2 id="top-h">Top rated near you</h2>
          <a className="link" href="#/find">See all<LuArrowRight aria-hidden="true" style={{ width: 16, height: 16, marginLeft: 4 }} /></a>
        </div>
        <div className="tech-grid">
          {top.map((t) => <TechCard key={t.id} tech={t} rating={liveRating(t, state.myReviews)} />)}
        </div>
      </section>

      {/* ---------- join ---------- */}
      <section className="wrap home-section">
        <div className="join-band">
          <div className="join-ic"><LuWrench aria-hidden="true" /></div>
          <div style={{ flex: 1 }}>
            <h2>Repair phones for a living?</h2>
            <p>Get customers who already trust you. Keep 90% of every quote, with no monthly fee.</p>
          </div>
          <a className="btn btn-primary" href="#/join">Join as a technician</a>
        </div>
      </section>
    </main>
  );
}

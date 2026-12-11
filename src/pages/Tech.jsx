import { useState } from "react";
import { LuBadgeCheck, LuCheck, LuClock, LuMapPin, LuShieldCheck, LuStore, LuUserX } from "react-icons/lu";
import { ISSUES, PARTS, getIssue, getTech } from "../data.js";
import { go } from "../router.js";
import { quoteFor, rs } from "../pricing.js";
import { liveRating, useStore } from "../store.jsx";
import { ISSUE_ICONS, Stars, TopBar } from "../components/ui.jsx";

export default function Tech({ id, query }) {
  const { state } = useStore();
  const tech = getTech(id);
  const [part, setPart] = useState("compatible");
  const [showAll, setShowAll] = useState(false);

  if (!tech) {
    return (
      <>
        <TopBar title="Technician" fallback="/find" />
        <main className="page empty">
          <div className="ic"><LuUserX aria-hidden="true" /></div>
          <h3>Technician not found</h3>
          <p>They may no longer be listed</p>
          <a className="btn btn-ghost" href="#/find">Back to search</a>
        </main>
      </>
    );
  }
  const r = liveRating(tech, state.myReviews);
  const chosen = getIssue(query.issue) && tech.issues.includes(query.issue) ? query.issue : tech.specialties[0];
  const reviews = showAll ? r.list : r.list.slice(0, 3);

  return (
    <div className="no-nav-wrap">
      <TopBar title={tech.shop} fallback="/find" />
      <main className="page no-nav">
        <div className="detail-layout">
        <div className="detail-main">
        <section className="idcard enter" aria-label="Verified technician card">
          <div className="row" style={{ position: "relative", zIndex: 1 }}>
            <div className="avatar lg" aria-hidden="true">{tech.initials}</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                {tech.name}<LuBadgeCheck aria-label="ID verified" style={{ width: 20, height: 20, color: "var(--accent)" }} />
              </div>
              <div style={{ fontSize: 14, opacity: 0.8 }}>{tech.shop}</div>
            </div>
          </div>
          <div className="kv">
            <div><small>Rating</small><b className="num">{r.rating.toFixed(1)} · {r.count} reviews</b></div>
            <div><small>Experience</small><b className="num">{tech.years} years</b></div>
            <div><small>Warranty</small><b className="num">{tech.warranty} days</b></div>
            <div><small>Verified since</small><b>{tech.since}</b></div>
          </div>
          <div className="chk">
            <span><LuCheck aria-hidden="true" />ID checked</span>
            <span><LuCheck aria-hidden="true" />Shop visited</span>
            <span><LuCheck aria-hidden="true" />Test repair passed</span>
          </div>
        </section>

        <section className="section">
          <div className="card card-pad stack-8">
            <div className="row"><LuMapPin aria-hidden="true" style={{ width: 18, height: 18, color: "var(--text-2)" }} /><span>{tech.area}, Lahore · <span className="num">{tech.km} km</span> away</span></div>
            <div className="row"><LuClock aria-hidden="true" style={{ width: 18, height: 18, color: "var(--text-2)" }} /><span>Next free slot: <b style={{ fontWeight: 500 }}>{tech.next}</b></span></div>
            <div className="row"><LuStore aria-hidden="true" style={{ width: 18, height: 18, color: "var(--text-2)" }} /><span>Shop visit or home visit</span></div>
          </div>
        </section>

        <section className="section" aria-labelledby="prices-h">
          <div className="section-head"><h2 id="prices-h">Prices</h2><span className="muted" style={{ fontSize: 13 }}>Budget phones, before fee</span></div>
          <div className="seg" role="group" aria-label="Part quality" style={{ marginBottom: 12 }}>
            {PARTS.map((p) => <button key={p.id} aria-pressed={part === p.id} onClick={() => setPart(p.id)}>{p.id === "original" ? "Original parts" : "Tested compatible"}</button>)}
          </div>
          <div className="card" style={{ padding: "4px 16px" }}>
            {ISSUES.filter((i) => tech.issues.includes(i.id)).map((i) => {
              const Icon = ISSUE_ICONS[i.id];
              return (
                <a key={i.id} href={`#/book/${tech.id}?issue=${i.id}&part=${part}`} className="row" style={{ minHeight: 52, textDecoration: "none", borderTop: "1px solid var(--line)" }}>
                  <Icon aria-hidden="true" style={{ width: 18, height: 18, color: "var(--text-2)" }} />
                  <span style={{ flex: 1 }}>{i.label}{tech.specialties.includes(i.id) && <span className="tag" style={{ marginLeft: 8 }}>Specialist</span>}</span>
                  <span className="mono">{rs(quoteFor(tech, i.id, null, part))}</span>
                </a>
              );
            })}
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Final quote depends on your phone model and is fixed before you book</p>
        </section>

        <section className="section" aria-labelledby="rev-h">
          <div className="section-head"><h2 id="rev-h">Reviews</h2><Stars rating={r.rating} count={r.count} /></div>
          <div className="card card-pad">
            {reviews.map((rv, k) => (
              <div className="review" key={k}>
                <div className="row between">
                  <b style={{ fontWeight: 600, fontSize: 15 }}>{rv.name}</b>
                  <span className="muted" style={{ fontSize: 13 }}>{rv.ago}</span>
                </div>
                <div className="stars" aria-label={`${rv.rating} out of 5`} style={{ marginTop: 2 }}>
                  {Array.from({ length: 5 }, (_, s) => <span key={s} style={{ color: s < rv.rating ? "var(--accent)" : "var(--line-strong)", fontSize: 14 }}>★</span>)}
                </div>
                {rv.text && <p>{rv.text}</p>}
              </div>
            ))}
            {r.list.length > 3 && (
              <button className="btn btn-text" onClick={() => setShowAll((v) => !v)}>{showAll ? "Show fewer" : `Show all ${r.list.length} reviews`}</button>
            )}
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 8, display: "flex", gap: 6, alignItems: "center" }}>
            <LuShieldCheck aria-hidden="true" style={{ width: 15, height: 15 }} />Only customers who booked through the app can review
          </p>
        </section>
        </div>
        <aside className="detail-aside">
          <div className="card card-pad aside-card">
            <div className="muted" style={{ fontSize: 13 }}>{getIssue(chosen).label} repair from</div>
            <div className="num" style={{ fontSize: 28, fontWeight: 600 }}>{rs(quoteFor(tech, chosen, null, part))}</div>
            <p className="sub" style={{ fontSize: 14, marginTop: 4 }}>{part === "original" ? "Original part" : "Tested compatible part"} · budget phones · plus booking fee from Rs 100</p>
            <ul className="check-list" style={{ margin: "16px 0", fontSize: 14 }}>
              <li><LuCheck aria-hidden="true" /><span>Price fixed before you book</span></li>
              <li><LuCheck aria-hidden="true" /><span>{tech.warranty}-day warranty</span></li>
              <li><LuCheck aria-hidden="true" /><span>Next free slot: {tech.next}</span></li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => go(`/book/${tech.id}?issue=${chosen}&part=${part}`)}>Book repair</button>
          </div>
        </aside>
        </div>
      </main>

      <div className="cta-bar mobile-only">
        <div className="total">
          <small>{getIssue(chosen).label} from</small>
          <strong className="num">{rs(quoteFor(tech, chosen, null, part))}</strong>
        </div>
        <button className="btn btn-primary" onClick={() => go(`/book/${tech.id}?issue=${chosen}&part=${part}`)}>Book repair</button>
      </div>
    </div>
  );
}

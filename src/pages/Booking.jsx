import { useState } from "react";
import { LuCheck, LuMessageCircle, LuPhone, LuStar, LuCircleCheck, LuFileQuestion } from "react-icons/lu";
import { PARTS, STATUSES, getIssue, getModel, getTech, getVisit } from "../data.js";
import { rs } from "../pricing.js";
import { useStore } from "../store.jsx";
import { PriceSlip, Sheet, TopBar } from "../components/ui.jsx";
import { statusOf } from "./Bookings.jsx";

const fmtTime = (ts) => new Date(ts).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const fmtDate = (ts) => new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function Booking({ id }) {
  const { state, advance, cancel, rate, notify } = useStore();
  const b = state.bookings.find((x) => x.id === id);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [contact, setContact] = useState(false);
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");

  if (!b) {
    return (
      <>
        <TopBar title="Booking" fallback="/bookings" />
        <main className="page empty">
          <div className="ic"><LuFileQuestion aria-hidden="true" /></div>
          <h3>Booking not found</h3>
          <p>It may have been made on another device</p>
          <a className="btn btn-ghost" href="#/bookings">Your bookings</a>
        </main>
      </>
    );
  }

  const t = getTech(b.techId);
  const s = statusOf(b);
  const done = b.status === STATUSES.length - 1;
  const canCancel = !b.cancelled && b.status < 2;
  const partLabel = b.issue === "software" ? "No parts" : PARTS.find((p) => p.id === b.part).label;
  const warrantyEnd = done ? new Date(b.completedAt + b.warranty * 86400000) : null;

  return (
    <div className="with-nav">
      <TopBar title={b.id} fallback="/bookings" />
      <main className="page">
        <div className="enter">
          <span className={"status " + s.cls}>{s.label}</span>
          <h1 style={{ marginTop: 6 }}>{getIssue(b.issue).label} repair</h1>
          <p className="sub" style={{ marginTop: 4 }}>{getModel(b.model)?.label} · {b.when}</p>
        </div>

        <div className="detail-layout">
        <div className="detail-main">
        <section className="section card card-pad row">
          <div className="avatar" aria-hidden="true">{t.initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3>{t.name}</h3>
            <div className="meta">{t.shop}</div>
          </div>
          <button className="icon-btn" aria-label={`Contact ${t.name}`} onClick={() => setContact(true)} style={{ background: "var(--brand-50)", color: "var(--brand-ink)" }}>
            <LuMessageCircle />
          </button>
        </section>

        {!b.cancelled && (
          <section className="section" aria-labelledby="prog-h">
            <h2 id="prog-h" style={{ marginBottom: 14 }}>Progress</h2>
            <ol className="timeline">
              {STATUSES.map((st, i) => {
                const cls = i < b.status || (done && i === b.status) ? "done" : i === b.status ? "now" : "";
                return (
                  <li key={st.id} className={"tl " + cls} aria-current={i === b.status ? "step" : undefined}>
                    <span className="dot">{cls === "done" && <LuCheck aria-hidden="true" />}</span>
                    <div>
                      <div className="row between">
                        <span className="t-title">{st.label}</span>
                        {b.history[i] && <span className="mono muted" style={{ fontSize: 12 }}>{fmtTime(b.history[i])}</span>}
                      </div>
                      {i <= b.status && <div className="t-note">{st.note}</div>}
                    </div>
                  </li>
                );
              })}
            </ol>
            {!done && (
              <div className="demo-box" style={{ marginTop: 16 }}>
                <p>Demo: move the repair to the next step</p>
                <button className="btn btn-ghost" style={{ minHeight: 40, fontSize: 14 }} onClick={() => { advance(b.id); notify(`Status: ${STATUSES[b.status + 1].label}`); }}>Next step</button>
              </div>
            )}
          </section>
        )}

        {done && (
          <section className="section" aria-labelledby="war-h">
            <h2 id="war-h" style={{ marginBottom: 12 }}>Warranty</h2>
            <div className="slip">
              <div className="slip-head">
                <div>
                  <div className="slip-title">WARRANTY SLIP · {b.id}</div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>{t.shop}</div>
                </div>
                <span className="stamp"><LuCircleCheck aria-hidden="true" />{b.warranty} DAYS</span>
              </div>
              <div className="slip-line"><span>Repair</span><span>{getIssue(b.issue).label}</span></div>
              <div className="slip-line"><span>Part</span><span>{partLabel}</span></div>
              <div className="slip-line"><span>Repaired on</span><span>{fmtDate(b.completedAt)}</span></div>
              <div className="slip-total"><span>Covered until</span><strong style={{ fontSize: 18 }}>{fmtDate(warrantyEnd)}</strong></div>
              <div className="slip-note">If the same fault comes back, book again from here and the repair is free</div>
            </div>
          </section>
        )}

        {done && (
          <section className="section" aria-labelledby="rate-h">
            <h2 id="rate-h" style={{ marginBottom: 12 }}>{b.review ? "Your review" : `Rate ${t.name.split(" ")[0]}`}</h2>
            <div className="card card-pad">
              {b.review ? (
                <>
                  <div className="stars" aria-label={`${b.review.rating} out of 5`}>
                    {Array.from({ length: 5 }, (_, i) => <LuStar key={i} aria-hidden="true" fill={i < b.review.rating ? "currentColor" : "none"} style={{ color: i < b.review.rating ? "var(--accent)" : "var(--line-strong)" }} />)}
                  </div>
                  {b.review.text && <p style={{ marginTop: 6 }}>{b.review.text}</p>}
                  <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Added to {t.name.split(" ")[0]}'s profile as a verified review</p>
                </>
              ) : (
                <>
                  <div className="star-input" role="radiogroup" aria-label="Rating">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} className={n <= stars ? "on" : ""} onClick={() => setStars(n)}>
                        <LuStar aria-hidden="true" fill={n <= stars ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                  <div className="field" style={{ marginTop: 12 }}>
                    <label htmlFor="rv">What went well or badly? <span className="muted" style={{ fontWeight: 400 }}>(optional)</span></label>
                    <textarea id="rv" className="textarea" value={text} onChange={(e) => setText(e.target.value)} maxLength={240} />
                  </div>
                  <button className="btn btn-dark btn-block" style={{ marginTop: 12 }} disabled={!stars} onClick={() => { rate(b.id, t.id, stars, text.trim()); notify("Thanks, your review is live"); }}>
                    Submit review
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        </div>
        <aside className="detail-aside">
        <section className="section" aria-labelledby="slip-h">
          <h2 id="slip-h" style={{ marginBottom: 12 }}>Price</h2>
          <PriceSlip b={b} title={`Repair slip · ${b.id}`} lines={{ sub: `${getVisit(b.visit).label} · ${b.pay === "cash" ? "cash after repair" : "JazzCash / Easypaisa"}` }} warranty={`${partLabel} · ${b.warranty}-day warranty`} />
        </section>

        <section className="section card card-pad">
          <dl className="kv-list" style={{ margin: 0 }}>
            <div><dt>Where</dt><dd>{b.address}</dd></div>
            <div><dt>Name</dt><dd>{b.name}</dd></div>
            <div><dt>Mobile</dt><dd className="num">{b.phone}</dd></div>
          </dl>
        </section>

        {canCancel && (
          <button className="btn btn-danger btn-block" style={{ marginTop: 20 }} onClick={() => setConfirmCancel(true)}>Cancel booking</button>
        )}
        {b.cancelled && <p className="muted" style={{ marginTop: 20, fontSize: 14 }}>This booking was cancelled. No money was charged.</p>}
        </aside>
        </div>
      </main>

      <Sheet open={confirmCancel} onClose={() => setConfirmCancel(false)} title="Cancel this booking?">
        <p className="sub">{t.name.split(" ")[0]} will be told straight away. Cancelling before the phone is handed over is free.</p>
        <div className="row" style={{ marginTop: 20 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setConfirmCancel(false)}>Keep it</button>
          <button className="btn btn-dark" style={{ flex: 1, background: "var(--danger)" }} onClick={() => { cancel(b.id); setConfirmCancel(false); notify("Booking cancelled"); }}>Cancel booking</button>
        </div>
      </Sheet>

      <Sheet open={contact} onClose={() => setContact(false)} title={`Contact ${t.name.split(" ")[0]}`}>
        <p className="sub">In the real app these open a call or a WhatsApp chat. Your number stays hidden from the technician.</p>
        <div className="stack-8" style={{ marginTop: 16 }}>
          <button className="btn btn-ghost btn-block" onClick={() => { setContact(false); notify("Demo: call would start here"); }}><LuPhone aria-hidden="true" />Call</button>
          <button className="btn btn-dark btn-block" onClick={() => { setContact(false); notify("Demo: WhatsApp chat would open here"); }}><LuMessageCircle aria-hidden="true" />WhatsApp</button>
        </div>
      </Sheet>
    </div>
  );
}

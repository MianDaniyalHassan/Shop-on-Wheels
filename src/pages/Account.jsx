import { useState } from "react";
import { LuBadgeCheck, LuChevronRight, LuCircleHelp, LuRotateCcw, LuShieldCheck, LuWrench, LuSmartphone, LuPencil } from "react-icons/lu";
import { MODELS, STATUSES, getIssue, getModel, getTech } from "../data.js";
import { useStore } from "../store.jsx";
import { Sheet } from "../components/ui.jsx";
import { useTheme } from "../theme.jsx";

const FAQ = [
  ["How do you check technicians?", "We check their CNIC in person, visit the shop, and watch a test repair before they can take bookings."],
  ["What if the price changes at the shop?", "The quote on your slip is fixed. If the technician finds a different fault, they must update the quote in the app and you approve it first."],
  ["What does the warranty cover?", "The same fault on the same part, for the days shown on your slip. Book again from the warranty and the repair is free."],
  ["Why is there a booking fee?", "It pays for verification, support and the warranty. It's Rs 100 for a shop visit and up to Rs 400 on Eid or closed days."],
];

export default function Account() {
  const { state, saveProfile, reset, notify } = useStore();
  const [edit, setEdit] = useState(false);
  const [help, setHelp] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [form, setForm] = useState(state.profile);
  const p = state.profile;
  const completed = state.bookings.filter((b) => !b.cancelled && b.status === STATUSES.length - 1);
  const app = state.application;
  const { choice, setChoice } = useTheme();

  return (
    <main className="page narrow" style={{ paddingTop: "calc(var(--safe-t) + 16px)" }}>
      <h1>Account</h1>

      <section className="section card card-pad row">
        <div className="avatar lg" aria-hidden="true" style={{ background: "var(--brand-50)", color: "var(--brand-ink)" }}>
          {(p.name || "G").slice(0, 1).toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2>{p.name || "Guest"}</h2>
          <div className="meta">{p.phone || "No number saved"}{p.model && <> · {getModel(p.model)?.label}</>}</div>
        </div>
        <button className="icon-btn" aria-label="Edit details" onClick={() => { setForm(state.profile); setEdit(true); }}><LuPencil /></button>
      </section>

      <section className="section" aria-labelledby="w-h">
        <div className="section-head"><h2 id="w-h">Warranty records</h2></div>
        {completed.length === 0 ? (
          <div className="card card-pad muted" style={{ fontSize: 14 }}>Completed repairs and their warranty slips appear here</div>
        ) : (
          <div className="card menu">
            {completed.map((b) => {
              const end = new Date(b.completedAt + b.warranty * 86400000);
              return (
                <a key={b.id} className="menu-item" href={`#/bookings/${b.id}`}>
                  <LuShieldCheck aria-hidden="true" />
                  <span style={{ flex: 1 }}>{getIssue(b.issue).label} · {getTech(b.techId).shop}<br /><span className="muted" style={{ fontSize: 13 }}>Covered until {end.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></span>
                  <LuChevronRight className="chev" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        )}
      </section>

      <section className="section" aria-labelledby="tech-h">
        <div className="section-head"><h2 id="tech-h">For technicians</h2></div>
        <div className="card menu">
          <a className="menu-item" href="#/join">
            <LuWrench aria-hidden="true" />
            <span style={{ flex: 1 }}>{app ? "Your application" : "Join as a technician"}<br />
              <span className="muted" style={{ fontSize: 13 }}>{app ? "Under verification" : "Keep 90% of every quote"}</span></span>
            <LuChevronRight className="chev" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="look-h">
        <div className="section-head"><h2 id="look-h">Appearance</h2></div>
        <div className="seg seg-3" role="group" aria-label="Theme">
          {[[null, "Device"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) => (
            <button key={l} aria-pressed={choice === v} onClick={() => setChoice(v)}>{l}</button>
          ))}
        </div>
        <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Device follows your phone or browser setting</p>
      </section>

      <section className="section" aria-labelledby="more-h">
        <div className="section-head"><h2 id="more-h">More</h2></div>
        <div className="card menu">
          <a className="menu-item" href="#/verify"><LuBadgeCheck aria-hidden="true" /><span style={{ flex: 1 }}>How we verify technicians</span><LuChevronRight className="chev" aria-hidden="true" /></a>
          <button className="menu-item" onClick={() => setHelp(true)}><LuCircleHelp aria-hidden="true" /><span style={{ flex: 1 }}>Help and questions</span><LuChevronRight className="chev" aria-hidden="true" /></button>
          <button className="menu-item" onClick={() => setConfirmReset(true)}><LuRotateCcw aria-hidden="true" /><span style={{ flex: 1 }}>Reset demo data</span><LuChevronRight className="chev" aria-hidden="true" /></button>
        </div>
      </section>

      <p className="muted" style={{ fontSize: 13, marginTop: 24, textAlign: "center" }}>
        Shop on Wheels demo · Entrepreneurship MGT11806, University of Lahore<br />Technicians and reviews are sample data
      </p>

      <Sheet open={edit} onClose={() => setEdit(false)} title="Your details">
        <div className="stack" style={{ gap: 16 }}>
          <div className="field"><label htmlFor="pn">Name</label><input id="pn" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></div>
          <div className="field"><label htmlFor="pp">Mobile number</label><input id="pp" className="input num" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" placeholder="0300 1234567" /></div>
          <div className="field"><label htmlFor="pm">Your phone</label>
            <select id="pm" className="select" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })}>
              <option value="">Not set</option>
              {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
          </div>
          <button className="btn btn-dark btn-block" onClick={() => { saveProfile(form); setEdit(false); notify("Details saved"); }}>Save</button>
        </div>
      </Sheet>

      <Sheet open={help} onClose={() => setHelp(false)} title="Help and questions">
        <div className="stack-8">
          {FAQ.map(([q, a]) => (
            <details key={q} className="card card-pad">
              <summary style={{ fontWeight: 600, cursor: "pointer", minHeight: 24 }}>{q}</summary>
              <p className="sub" style={{ marginTop: 8, fontSize: 15 }}>{a}</p>
            </details>
          ))}
        </div>
        <button className="btn btn-ghost btn-block" style={{ marginTop: 16 }} onClick={() => { setHelp(false); notify("Demo: WhatsApp support would open here"); }}>
          <LuSmartphone aria-hidden="true" />Chat with support on WhatsApp
        </button>
      </Sheet>

      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title="Reset demo data?">
        <p className="sub">This clears your bookings, reviews, saved details and technician application on this device.</p>
        <div className="row" style={{ marginTop: 20 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setConfirmReset(false)}>Keep data</button>
          <button className="btn btn-dark" style={{ flex: 1 }} onClick={() => { reset(); setConfirmReset(false); notify("Demo data cleared"); }}>Reset</button>
        </div>
      </Sheet>
    </main>
  );
}

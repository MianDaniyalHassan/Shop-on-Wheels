import { useState } from "react";
import { LuCalendarX, LuChevronRight } from "react-icons/lu";
import { STATUSES, getIssue, getTech } from "../data.js";
import { rs } from "../pricing.js";
import { useStore } from "../store.jsx";

export function statusOf(b) {
  if (b.cancelled) return { label: "Cancelled", cls: "cancel" };
  if (b.status === STATUSES.length - 1) return { label: "Completed", cls: "done" };
  return { label: STATUSES[b.status].label, cls: "" };
}

export default function Bookings() {
  const { state } = useStore();
  const [tab, setTab] = useState("current");
  const current = state.bookings.filter((b) => !b.cancelled && b.status < STATUSES.length - 1);
  const past = state.bookings.filter((b) => b.cancelled || b.status === STATUSES.length - 1);
  const list = tab === "current" ? current : past;

  return (
    <main className="page medium" style={{ paddingTop: "calc(var(--safe-t) + 16px)" }}>
      <h1>Bookings</h1>
      <div className="seg" role="group" aria-label="Show" style={{ marginTop: 16 }}>
        <button aria-pressed={tab === "current"} onClick={() => setTab("current")}>Current <span className="num muted">{current.length}</span></button>
        <button aria-pressed={tab === "past"} onClick={() => setTab("past")}>Past <span className="num muted">{past.length}</span></button>
      </div>

      <div className="tech-grid" style={{ marginTop: 16 }}>
        {list.map((b) => {
          const t = getTech(b.techId);
          const s = statusOf(b);
          return (
            <a key={b.id} href={`#/bookings/${b.id}`} className="card card-pad" style={{ textDecoration: "none", display: "block" }}>
              <div className="row between">
                <span className={"status " + s.cls}>{s.label}</span>
                <span className="mono muted" style={{ fontSize: 13 }}>{b.id}</span>
              </div>
              <div className="row" style={{ marginTop: 10 }}>
                <div className="avatar" aria-hidden="true">{t.initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3>{getIssue(b.issue).label} repair</h3>
                  <div className="meta">{t.name} · {b.when}</div>
                </div>
                <LuChevronRight aria-hidden="true" style={{ width: 20, height: 20, color: "var(--text-3)" }} />
              </div>
              <div className="price-row" style={{ marginTop: 12 }}>
                <span className="lbl">Total</span>
                <span className="mono">{rs(b.total)}</span>
              </div>
            </a>
          );
        })}
      </div>

      {list.length === 0 && (
        <div className="empty">
          <div className="ic"><LuCalendarX aria-hidden="true" /></div>
          <h3>{tab === "current" ? "No repairs in progress" : "No past repairs yet"}</h3>
          <p>{tab === "current" ? "Book a verified technician and track the repair here" : "Completed and cancelled repairs show up here"}</p>
          {tab === "current" && <a className="btn btn-dark" href="#/find">Find a technician</a>}
        </div>
      )}
    </main>
  );
}

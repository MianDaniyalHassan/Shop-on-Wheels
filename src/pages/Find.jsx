import { useMemo, useState } from "react";
import { LuSlidersHorizontal, LuSearchX } from "react-icons/lu";
import { AREAS, ISSUES, TECHNICIANS, getIssue } from "../data.js";
import { go } from "../router.js";
import { quoteFor } from "../pricing.js";
import { liveRating, useStore } from "../store.jsx";
import { ISSUE_ICONS, Sheet, TechCard } from "../components/ui.jsx";

const SORTS = [
  { id: "rating", label: "Top rated" },
  { id: "price", label: "Lowest price" },
  { id: "distance", label: "Nearest" },
];

export default function Find({ query }) {
  const { state } = useStore();
  const issueId = getIssue(query.issue) ? query.issue : null;
  const [sort, setSort] = useState(query.sort || "rating");
  const [area, setArea] = useState("all");
  const [sheet, setSheet] = useState(false);

  const setIssue = (id) => go(id && id !== issueId ? `/find?issue=${id}` : "/find");

  const list = useMemo(() => {
    let l = TECHNICIANS.filter((t) => (!issueId || t.issues.includes(issueId)) && (area === "all" || t.area === area))
      .map((t) => ({ t, r: liveRating(t, state.myReviews), q: issueId ? quoteFor(t, issueId) : 0 }));
    if (sort === "price" && issueId) l.sort((a, b) => a.q - b.q);
    else if (sort === "price") l.sort((a, b) => a.t.priceMult - b.t.priceMult);
    else if (sort === "distance") l.sort((a, b) => a.t.km - b.t.km);
    else l.sort((a, b) => b.r.rating - a.r.rating || b.r.count - a.r.count);
    return l;
  }, [issueId, sort, area, state.myReviews]);

  const issue = getIssue(issueId);
  const filtersOn = area !== "all" || sort !== "rating";

  return (
    <main className="page" style={{ paddingTop: "calc(var(--safe-t) + 16px)" }}>
      <div className="row between">
        <h1>{issue ? `${issue.label} repair` : "Find a technician"}</h1>
        <div className="find-controls">
          <select className="select" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>{SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
          <select className="select" aria-label="Area" value={area} onChange={(e) => setArea(e.target.value)}><option value="all">All of Lahore</option>{AREAS.map((a) => <option key={a}>{a}</option>)}</select>
        </div>
        <button className="icon-btn mobile-only" aria-label="Sort and filter" onClick={() => setSheet(true)} style={{ position: "relative" }}>
          <LuSlidersHorizontal />
          {filtersOn && <span style={{ position: "absolute", top: 10, right: 10, width: 8, height: 8, borderRadius: 4, background: "var(--accent)" }} />}
        </button>
      </div>
      <p className="sub" style={{ marginTop: 4 }}>
        {list.length} verified {list.length === 1 ? "technician" : "technicians"}{area !== "all" ? ` in ${area}` : " in Lahore"}
        {" · "}{SORTS.find((s) => s.id === sort).label.toLowerCase()}
      </p>

      <div className="chips" style={{ marginTop: 16 }} role="group" aria-label="Problem">
        <button className="chip" aria-pressed={!issueId} onClick={() => setIssue(null)}>All</button>
        {ISSUES.map((i) => {
          const Icon = ISSUE_ICONS[i.id];
          return (
            <button key={i.id} className="chip" aria-pressed={issueId === i.id} onClick={() => setIssue(i.id)}>
              <Icon aria-hidden="true" />{i.label}
            </button>
          );
        })}
      </div>

      {query.q && !issue && <p className="muted" style={{ fontSize: 14, marginTop: 12 }}>No exact match for “{query.q}”. Pick a problem above to see prices.</p>}

      <div className="tech-grid" style={{ marginTop: 16 }}>
        {list.map(({ t, r, q }) => <TechCard key={t.id} tech={t} rating={r} issueLabel={issue} quote={q} />)}
      </div>

      {list.length === 0 && (
        <div className="empty">
          <div className="ic"><LuSearchX aria-hidden="true" /></div>
          <h3>No technicians match</h3>
          <p>Try another area or clear the filters</p>
          <button className="btn btn-ghost" onClick={() => { setArea("all"); setSort("rating"); }}>Clear filters</button>
        </div>
      )}

      <Sheet open={sheet} onClose={() => setSheet(false)} title="Sort and filter">
        <div className="field">
          <span className="label">Sort by</span>
          <div className="stack-8">
            {SORTS.map((s) => (
              <button key={s.id} className="option" role="radio" aria-checked={sort === s.id} onClick={() => setSort(s.id)}>
                <span className="radio" /><span className="o-main"><span className="o-title">{s.label}</span></span>
              </button>
            ))}
          </div>
        </div>
        <div className="field" style={{ marginTop: 20 }}>
          <label htmlFor="area">Area</label>
          <select id="area" className="select" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="all">All of Lahore</option>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div className="row" style={{ marginTop: 24 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => { setSort("rating"); setArea("all"); }}>Reset</button>
          <button className="btn btn-dark" style={{ flex: 2 }} onClick={() => setSheet(false)}>Show {list.length} results</button>
        </div>
      </Sheet>
    </main>
  );
}

import { useMemo, useState } from "react";
import { LuBanknote, LuSmartphone, LuChevronDown, LuInfo } from "react-icons/lu";
import { AREAS, MODELS, PARTS, VISITS, getIssue, getModel, getTech, getVisit } from "../data.js";
import { go } from "../router.js";
import { breakdown, quoteFor, rs } from "../pricing.js";
import { useStore } from "../store.jsx";
import { PriceSlip, TopBar } from "../components/ui.jsx";

const HOURS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const fmtHour = (h) => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? "pm" : "am"}`;
const PHONE_RE = /^03\d{2}[- ]?\d{7}$/;

function days() {
  const out = [];
  const now = new Date();
  for (let i = 0; i < 3; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    out.push({
      key: d.toISOString().slice(0, 10),
      top: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "short" }),
      sub: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      date: d,
    });
  }
  return out;
}

export default function Book({ id, query }) {
  const { state, addBooking, saveProfile, notify } = useStore();
  const tech = getTech(id);
  const [step, setStep] = useState(1);
  const [model, setModel] = useState(state.profile.model || "");
  const [issue, setIssue] = useState(tech && tech.issues.includes(query.issue) ? query.issue : tech?.issues[0]);
  const [part, setPart] = useState(query.part === "original" ? "original" : "compatible");
  const [visit, setVisit] = useState("shop");
  const dayList = useMemo(days, []);
  const [day, setDay] = useState(dayList[0].key);
  const [hour, setHour] = useState(null);
  const [area, setArea] = useState(tech?.area || AREAS[0]);
  const [street, setStreet] = useState("");
  const [name, setName] = useState(state.profile.name);
  const [phone, setPhone] = useState(state.profile.phone);
  const [pay, setPay] = useState("cash");
  const [showSplit, setShowSplit] = useState(false);
  const [touched, setTouched] = useState(false);

  if (!tech) { go("/find"); return null; }

  const quote = quoteFor(tech, issue, model || null, part);
  const b = breakdown(quote, visit);
  const issueObj = getIssue(issue);
  const visitObj = getVisit(visit);
  const nowHour = new Date().getHours();
  const busy = (h) => (h * 7 + Number(tech.id.slice(1)) * 3) % 5 === 0; // some slots already booked
  const past = (h) => day === dayList[0].key && h <= nowHour;

  const errs = {
    model: !model && "Choose your phone model",
    hour: visit !== "urgent" && hour == null && "Pick a time",
    street: visit !== "shop" && street.trim().length < 4 && "Add your street or house address",
    name: name.trim().length < 2 && "Enter your name",
    phone: !PHONE_RE.test(phone.trim()) && "Use a mobile number like 0300 1234567",
  };
  const stepOk = step === 1 ? !errs.model : step === 2 ? !errs.hour && !errs.street : !errs.name && !errs.phone;

  const next = () => {
    if (!stepOk) { setTouched(true); return; }
    setTouched(false);
    if (step < 3) { setStep(step + 1); window.scrollTo(0, 0); return; }
    const dayObj = dayList.find((d) => d.key === day);
    const id2 = addBooking({
      techId: tech.id, issue, model, part, visit, pay,
      when: visit === "urgent" ? "Within 2 hours" : `${dayObj.top}, ${dayObj.sub} · ${fmtHour(hour)}`,
      address: visit === "shop" ? `${tech.shop}, ${tech.area}` : `${street.trim()}, ${area}`,
      name: name.trim(), phone: phone.trim(), ...b, warranty: tech.warranty,
    });
    saveProfile({ name: name.trim(), phone: phone.trim(), model });
    notify("Booking sent to " + tech.name.split(" ")[0]);
    go(`/bookings/${id2}`);
  };
  const prev = () => (step > 1 ? (setStep(step - 1), window.scrollTo(0, 0)) : window.history.back());
  const show = (k) => touched && errs[k];

  return (
    <div>
      <TopBar title="Book repair" onBack={prev} />
      <main className="page no-nav">
        <div className="detail-layout">
        <div className="detail-main">
        <div className="step-label">STEP {step} OF 3</div>
        <div className="steps" aria-hidden="true">{[1, 2, 3].map((s) => <span key={s} className={s <= step ? "on" : ""} />)}</div>

        {step === 1 && (
          <div className="stack enter" style={{ gap: 20 }}>
            <h2>What needs fixing?</h2>
            <div className="field">
              <label htmlFor="model">Phone model</label>
              <select id="model" className="select" value={model} onChange={(e) => setModel(e.target.value)} aria-invalid={!!show("model")}>
                <option value="">Select your phone</option>
                {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
              {show("model") ? <span className="err">{errs.model}</span> : <span className="hint">The price depends on the model</span>}
            </div>
            <div className="field">
              <span className="label" id="issue-l">Problem</span>
              <div className="stack-8" role="radiogroup" aria-labelledby="issue-l">
                {tech.issues.map((iid) => {
                  const i = getIssue(iid);
                  return (
                    <button key={iid} type="button" className="option" role="radio" aria-checked={issue === iid} onClick={() => setIssue(iid)}>
                      <span className="radio" />
                      <span className="o-main"><span className="o-title">{i.label}</span><br /><span className="o-note">{i.long}</span></span>
                      <span className="o-price">{rs(quoteFor(tech, iid, model || null, part))}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            {issue !== "software" && (
              <div className="field">
                <span className="label" id="part-l">Part quality</span>
                <div className="stack-8" role="radiogroup" aria-labelledby="part-l">
                  {PARTS.map((p) => (
                    <button key={p.id} type="button" className="option" role="radio" aria-checked={part === p.id} onClick={() => setPart(p.id)}>
                      <span className="radio" />
                      <span className="o-main"><span className="o-title">{p.label}</span><br /><span className="o-note">{p.note}</span></span>
                      <span className="o-price">{rs(quoteFor(tech, issue, model || null, p.id))}</span>
                    </button>
                  ))}
                </div>
                <span className="hint">The part you choose is written on your repair slip</span>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="stack enter" style={{ gap: 20 }}>
            <h2>Where and when?</h2>
            <div className="field">
              <span className="label" id="visit-l">Visit type</span>
              <div className="stack-8" role="radiogroup" aria-labelledby="visit-l">
                {VISITS.map((v) => (
                  <button key={v.id} type="button" className={"option" + (v.id === "urgent" ? " urgent" : "")} role="radio" aria-checked={visit === v.id} onClick={() => setVisit(v.id)}>
                    <span className="radio" />
                    <span className="o-main"><span className="o-title">{v.label}</span><br /><span className="o-note">{v.note}</span></span>
                    <span className="o-price">+{rs(v.fee)}</span>
                  </button>
                ))}
              </div>
              <span className="hint">The booking fee is the only extra you pay us</span>
            </div>

            {visit !== "shop" && (
              <div className="field">
                <label htmlFor="street">Your address</label>
                <select className="select" value={area} onChange={(e) => setArea(e.target.value)} aria-label="Area">
                  {AREAS.map((a) => <option key={a}>{a}</option>)}
                </select>
                <input id="street" className="input" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="House 12, Street 4, Block C" autoComplete="street-address" aria-invalid={!!show("street")} />
                {show("street") && <span className="err">{errs.street}</span>}
              </div>
            )}
            {visit === "shop" && (
              <div className="card card-pad" style={{ fontSize: 14 }}>
                <b style={{ fontWeight: 600 }}>{tech.shop}</b><br /><span className="sub">{tech.area}, Lahore · {tech.km} km away</span>
              </div>
            )}

            {visit === "urgent" ? (
              <div className="card card-pad row" style={{ fontSize: 14 }}>
                <span className="tag urgent">Urgent</span>
                <span>{tech.name.split(" ")[0]} will confirm and reach you within 2 hours</span>
              </div>
            ) : (
              <>
                <div className="field">
                  <span className="label">Day</span>
                  <div className="days">
                    {dayList.map((d) => (
                      <button key={d.key} type="button" className="day-btn" aria-pressed={day === d.key} onClick={() => { setDay(d.key); setHour(null); }}>
                        {d.top}<small>{d.sub}</small>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <span className="label">Time</span>
                  <div className="slots">
                    {HOURS.map((h) => (
                      <button key={h} type="button" className="slot-btn" aria-pressed={hour === h} disabled={busy(h) || past(h)} onClick={() => setHour(h)}>
                        {fmtHour(h)}
                      </button>
                    ))}
                  </div>
                  {show("hour") && <span className="err">{errs.hour}</span>}
                </div>
              </>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="stack enter" style={{ gap: 20 }}>
            <h2>Check and confirm</h2>
            <div className="mobile-only"><PriceSlip
              b={b}
              lines={{ sub: `${issueObj.label} · ${getModel(model)?.label}` }}
              warranty={`${tech.warranty}-day warranty · ${issue === "software" ? "no parts" : PARTS.find((p) => p.id === part).label.toLowerCase()} · ${visitObj.label.toLowerCase()}`}
            /></div>
            <div style={{ marginTop: -8 }}>
              <button type="button" className="btn btn-text" aria-expanded={showSplit} onClick={() => setShowSplit((v) => !v)} style={{ paddingLeft: 0 }}>
                <LuInfo aria-hidden="true" />Where your money goes<LuChevronDown aria-hidden="true" style={{ transform: showSplit ? "rotate(180deg)" : "none", transition: "transform 150ms" }} />
              </button>
              {showSplit && (
                <div className="split">
                  <div className="slip-line"><span>{tech.name.split(" ")[0]} receives (quote − 10%)</span><span>{rs(b.technicianGets)}</span></div>
                  <div className="slip-line"><span>Shop on Wheels keeps (fee + 10%)</span><span>{rs(b.platformEarns)}</span></div>
                  <p className="muted" style={{ marginTop: 6 }}>Our share pays for verification, support and your warranty</p>
                </div>
              )}
            </div>

            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!show("name")} />
              {show("name") && <span className="err">{errs.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="phone">Mobile number</label>
              <input id="phone" className="input num" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="0300 1234567" aria-invalid={!!show("phone")} />
              {show("phone") ? <span className="err">{errs.phone}</span> : <span className="hint">The technician calls this number to confirm</span>}
            </div>
            <div className="field">
              <span className="label" id="pay-l">Payment</span>
              <div className="stack-8" role="radiogroup" aria-labelledby="pay-l">
                {[
                  { id: "cash", label: "Cash after repair", note: "Pay when your phone is fixed and tested", Icon: LuBanknote },
                  { id: "wallet", label: "JazzCash or Easypaisa", note: "Demo only, no money is charged", Icon: LuSmartphone },
                ].map((p) => (
                  <button key={p.id} type="button" className="option" role="radio" aria-checked={pay === p.id} onClick={() => setPay(p.id)}>
                    <span className="radio" />
                    <span className="o-main"><span className="o-title">{p.label}</span><br /><span className="o-note">{p.note}</span></span>
                    <p.Icon aria-hidden="true" style={{ width: 20, height: 20, color: "var(--text-2)" }} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        </div>
        <aside className="detail-aside">
          <div className="aside-card">
            <PriceSlip b={b} title="Your repair" lines={{ sub: `${issueObj.label} · ${getModel(model)?.label || "choose a model"}` }} warranty={`${tech.shop} · ${visitObj.label.toLowerCase()} · ${tech.warranty}-day warranty`} />
            <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={next}>{step < 3 ? "Continue" : "Confirm booking"}</button>
            {touched && !stepOk && <p className="err" style={{ fontSize: 13, marginTop: 8, color: "var(--danger)" }}>Fill in the highlighted fields first</p>}
          </div>
        </aside>
        </div>
      </main>

      <div className="cta-bar mobile-only">
        <div className="total">
          <small>Total</small>
          <strong className="num">{rs(b.total)}</strong>
        </div>
        <button className="btn btn-primary" onClick={next}>{step < 3 ? "Continue" : "Confirm booking"}</button>
      </div>
    </div>
  );
}

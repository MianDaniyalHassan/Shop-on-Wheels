import { useState } from "react";
import { LuBadgeCheck, LuCheck, LuClock, LuStore, LuUsers } from "react-icons/lu";
import { AREAS, ISSUES } from "../data.js";
import { useStore } from "../store.jsx";
import { TopBar } from "../components/ui.jsx";

const PHONE_RE = /^03\d{2}[- ]?\d{7}$/;

export default function Join() {
  const { state, apply, notify } = useStore();
  const [f, setF] = useState({ name: "", phone: "", shop: "", area: "", years: "", services: [] });
  const [touched, setTouched] = useState(false);
  const app = state.application;

  const errs = {
    name: f.name.trim().length < 2 && "Enter your full name",
    phone: !PHONE_RE.test(f.phone.trim()) && "Use a mobile number like 0300 1234567",
    shop: f.shop.trim().length < 2 && "Enter your shop name",
    area: !f.area && "Choose your area",
    years: !(Number(f.years) >= 1 && Number(f.years) <= 50) && "Enter years between 1 and 50",
    services: f.services.length === 0 && "Pick at least one repair you do",
  };
  const show = (k) => touched && errs[k];
  const toggle = (id) => setF((x) => ({ ...x, services: x.services.includes(id) ? x.services.filter((s) => s !== id) : [...x.services, id] }));
  const submit = (e) => {
    e.preventDefault();
    if (Object.values(errs).some(Boolean)) {
      setTouched(true);
      const first = Object.keys(errs).find((k) => errs[k]);
      document.getElementById("j-" + first)?.focus();
      return;
    }
    apply({ ...f, name: f.name.trim(), shop: f.shop.trim() });
    notify("Application sent");
    window.scrollTo(0, 0);
  };

  if (app) {
    return (
      <>
        <TopBar title="Your application" fallback="/account" />
        <main className="page narrow">
          <div className="empty enter" style={{ paddingBottom: 16 }}>
            <div className="ic"><LuClock aria-hidden="true" /></div>
            <h2>Under verification</h2>
            <p>Thanks, {app.name.split(" ")[0]}. Our team will call {app.phone} within 2 working days to book your shop visit.</p>
          </div>
          <div className="card card-pad">
            <h3 style={{ marginBottom: 12 }}>What happens next</h3>
            <ul className="check-list">
              <li><LuCheck aria-hidden="true" /><span>Application received for <b style={{ fontWeight: 600 }}>{app.shop}</b>, {app.area}</span></li>
              <li><LuBadgeCheck aria-hidden="true" style={{ color: "var(--text-3)" }} /><span className="sub">We visit your shop and check your CNIC in person</span></li>
              <li><LuStore aria-hidden="true" style={{ color: "var(--text-3)" }} /><span className="sub">You do one test repair while we watch</span></li>
              <li><LuUsers aria-hidden="true" style={{ color: "var(--text-3)" }} /><span className="sub">Your profile goes live and bookings start</span></li>
            </ul>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <TopBar title="Join as a technician" fallback="/account" />
      <main className="page narrow">
        <section className="enter">
          <h1>Get customers who already trust you</h1>
          <p className="sub" style={{ marginTop: 8 }}>We send you verified bookings. You keep 90% of every quote, with no monthly fee.</p>
        </section>

        <section className="section card card-pad">
          <dl className="kv-list" style={{ margin: 0 }}>
            <div><dt>You keep</dt><dd className="num">90% of the quote</dd></div>
            <div><dt>Our commission</dt><dd className="num">10%, only on completed jobs</dd></div>
            <div><dt>Monthly fee</dt><dd className="num">Rs 0</dd></div>
          </dl>
        </section>

        <form className="section stack" style={{ gap: 16 }} onSubmit={submit} noValidate>
          <h2>Your details</h2>
          <div className="field">
            <label htmlFor="j-name">Full name</label>
            <input id="j-name" className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" aria-invalid={!!show("name")} aria-describedby={show("name") ? "e-name" : undefined} />
            {show("name") && <span id="e-name" className="err">{errs.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="j-phone">Mobile number</label>
            <input id="j-phone" className="input num" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" placeholder="0300 1234567" autoComplete="tel" aria-invalid={!!show("phone")} />
            {show("phone") && <span className="err">{errs.phone}</span>}
          </div>
          <div className="field">
            <label htmlFor="j-shop">Shop name</label>
            <input id="j-shop" className="input" value={f.shop} onChange={(e) => setF({ ...f, shop: e.target.value })} aria-invalid={!!show("shop")} />
            {show("shop") && <span className="err">{errs.shop}</span>}
          </div>
          <div className="row" style={{ alignItems: "flex-start" }}>
            <div className="field" style={{ flex: 2 }}>
              <label htmlFor="j-area">Area</label>
              <select id="j-area" className="select" value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })} aria-invalid={!!show("area")}>
                <option value="">Select</option>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
              {show("area") && <span className="err">{errs.area}</span>}
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label htmlFor="j-years">Years</label>
              <input id="j-years" className="input num" value={f.years} onChange={(e) => setF({ ...f, years: e.target.value.replace(/\D/g, "") })} inputMode="numeric" aria-invalid={!!show("years")} />
            </div>
          </div>
          {show("years") && <span className="err" style={{ marginTop: -8 }}>{errs.years}</span>}
          <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="label" style={{ marginBottom: 6 }}>Repairs you do</legend>
            <div className="checks" id="j-services" tabIndex={-1}>
              {ISSUES.map((i) => (
                <label key={i.id} className="checkbox">
                  <input type="checkbox" checked={f.services.includes(i.id)} onChange={() => toggle(i.id)} />
                  {i.label}
                </label>
              ))}
            </div>
            {show("services") && <span className="err">{errs.services}</span>}
          </fieldset>
          <p className="muted" style={{ fontSize: 13 }}>We check your CNIC in person during the shop visit, so you don't need to upload it here.</p>
          <button type="submit" className="btn btn-primary btn-block">Send application</button>
        </form>
      </main>
    </>
  );
}

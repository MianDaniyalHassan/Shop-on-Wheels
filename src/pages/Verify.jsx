import { LuBadgeCheck, LuEye, LuIdCard, LuStar, LuStore, LuUserX } from "react-icons/lu";
import { TopBar } from "../components/ui.jsx";

const STEPS = [
  { Icon: LuIdCard, title: "Identity check", text: "We check the technician's CNIC in person and match it to their face and phone number." },
  { Icon: LuStore, title: "Shop visit", text: "Someone from our team visits the shop to confirm the address and that it's a real, working repair shop." },
  { Icon: LuEye, title: "Test repair", text: "The technician does one repair while we watch, so we know the skill matches the listing." },
  { Icon: LuStar, title: "Ratings after every job", text: "Only customers who booked through the app can leave a review, so ratings can't be bought." },
  { Icon: LuUserX, title: "Removed if trust breaks", text: "Fake parts, invented faults or repeated low ratings and the technician is taken off the app." },
];

export default function Verify() {
  return (
    <>
      <TopBar title="How we verify" fallback="/account" />
      <main className="page narrow">
        <section className="enter">
          <h1>Every technician is checked before your phone reaches them</h1>
          <p className="sub" style={{ marginTop: 8 }}>In our survey of 63 people in Lahore, 84% weren't sure an unfamiliar repairer was honest. These checks are how we change that.</p>
        </section>
        <ol className="timeline section" style={{ marginTop: 28 }}>
          {STEPS.map(({ Icon, title, text }) => (
            <li key={title} className="tl done">
              <span className="dot"><Icon aria-hidden="true" /></span>
              <div style={{ paddingBottom: 4 }}>
                <div className="t-title">{title}</div>
                <div className="t-note" style={{ fontSize: 14 }}>{text}</div>
              </div>
            </li>
          ))}
        </ol>
        <div className="section card card-pad row">
          <LuBadgeCheck aria-hidden="true" style={{ width: 28, height: 28, color: "var(--brand-ink)", flex: "none" }} />
          <p style={{ fontSize: 14 }}>Look for this badge. It means all three checks were passed.</p>
        </div>
        <a className="btn btn-dark btn-block" href="#/find" style={{ marginTop: 20 }}>Find a verified technician</a>
      </main>
    </>
  );
}

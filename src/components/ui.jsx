import { useEffect, useState } from "react";
import {
  LuBadgeCheck, LuCalendarCheck, LuChevronLeft, LuCircleCheck, LuClock, LuHouse, LuSearch, LuStar, LuUser,
  LuSmartphone, LuBatteryMedium, LuSun, LuMoon, LuPlugZap, LuDroplets, LuCamera, LuVolume2, LuCpu, LuSquareStack,
} from "react-icons/lu";
import { back as goBack } from "../router.js";
import { useStore } from "../store.jsx";
import { rs } from "../pricing.js";
import { useTheme } from "../theme.jsx";

export function ThemeToggle({ className = "" }) {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className={"icon-btn theme-btn " + className} onClick={toggle} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === "dark" ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
    </button>
  );
}

export const ISSUE_ICONS = {
  screen: LuSmartphone, battery: LuBatteryMedium, charging: LuPlugZap, water: LuDroplets,
  camera: LuCamera, audio: LuVolume2, software: LuCpu, back: LuSquareStack,
};

export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0b3d2e" />
      <rect x="20" y="10" width="24" height="44" rx="5" fill="none" stroke="#fbf4e3" strokeWidth="3.5" />
      <path d="M26 40l12-12" stroke="#f5b800" strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="48" r="2" fill="#fbf4e3" />
    </svg>
  );
}

export function BrandBar() {
  return (
    <header className="brandbar">
      <a className="logo" href="#/" aria-label="Shop on Wheels home">
        <LogoMark />
        <span className="logo-name">Shop on Wheels</span>
      </a>
      <span className="demo-tag" title="Sample data for a class demo">Demo</span>
    </header>
  );
}

export function TopNav({ path }) {
  const { state } = useStore();
  const active = state.bookings.filter((b) => !b.cancelled && b.status < 5).length;
  const links = [
    { to: "/find", label: "Find a technician", match: (p) => p.startsWith("/find") || p.startsWith("/tech") || p.startsWith("/book/") },
    { to: "/verify", label: "How we verify", match: (p) => p.startsWith("/verify") },
    { to: "/bookings", label: "Bookings", match: (p) => p.startsWith("/bookings"), badge: active },
    { to: "/account", label: "Account", match: (p) => p.startsWith("/account") || p.startsWith("/join") },
  ];
  return (
    <header className="topnav">
      <div className="topnav-in">
        <a className="logo" href="#/" aria-label="Shop on Wheels home">
          <LogoMark />
          <span className="logo-name">Shop on Wheels</span>
        </a>
        <nav aria-label="Main" className="topnav-links">
          {links.map((l) => (
            <a key={l.to} href={"#" + l.to} aria-current={l.match(path) ? "page" : undefined}>
              {l.label}
              {l.badge > 0 && <span className="nav-badge">{l.badge}</span>}
            </a>
          ))}
        </nav>
        <span className="demo-tag" title="Sample data for a class demo">Demo</span>
        <ThemeToggle />
        <a className="btn btn-primary btn-sm" href="#/find">Book a repair</a>
      </div>
    </header>
  );
}

export function Footer({ deskOnly = false }) {
  return (
    <footer className={"footer" + (deskOnly ? " desk-only" : "")}>
      <div className="footer-in">
        <div>
          <a className="logo" href="#/"><LogoMark size={28} /><span className="logo-name">Shop on Wheels</span></a>
          <p className="muted" style={{ fontSize: 14, marginTop: 8, maxWidth: 360 }}>Trust-first phone repair for Lahore. Verified technicians, prices fixed before you book, a warranty on every repair.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="#/find">Find a technician</a>
          <a href="#/verify">How we verify</a>
          <a href="#/join">Join as a technician</a>
          <a href="#/bookings">Your bookings</a>
        </nav>
      </div>
      <div className="footer-note">Class demo for Entrepreneurship MGT11806, University of Lahore · Technicians and reviews are sample data · Survey figures from our own survey, n = 63</div>
    </footer>
  );
}

export function TopBar({ title, onBack, fallback = "/", right = null }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 4);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={"topbar" + (scrolled ? " scrolled" : "")}>
      <button className="icon-btn" aria-label="Back" onClick={onBack || (() => goBack(fallback))}>
        <LuChevronLeft />
      </button>
      <h1>{title}</h1>
      {right || <span style={{ width: 44 }} />}
    </header>
  );
}

export function TabBar({ path }) {
  const { state } = useStore();
  const active = state.bookings.filter((b) => !b.cancelled && b.status < 5).length;
  const tabs = [
    { to: "/", label: "Home", Icon: LuHouse, match: (p) => p === "/" },
    { to: "/find", label: "Find", Icon: LuSearch, match: (p) => p.startsWith("/find") || p.startsWith("/tech") },
    { to: "/bookings", label: "Bookings", Icon: LuCalendarCheck, match: (p) => p.startsWith("/bookings") },
    { to: "/account", label: "Account", Icon: LuUser, match: (p) => ["/account", "/join", "/verify"].some((x) => p.startsWith(x)) },
  ];
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map(({ to, label, Icon, match }) => (
        <a key={to} href={"#" + to} className="tab" aria-current={match(path) ? "page" : undefined}>
          <Icon aria-hidden="true" />
          {label}
          {to === "/bookings" && active > 0 && <span className="badge" aria-label={`${active} active`}>{active}</span>}
        </a>
      ))}
    </nav>
  );
}

export function Stars({ rating, count }) {
  return (
    <span className="stars num">
      <LuStar aria-hidden="true" fill="currentColor" />
      {rating.toFixed(1)}
      {count != null && <span className="muted" style={{ fontWeight: 400 }}>({count})</span>}
    </span>
  );
}

export function Verified({ label = "ID verified" }) {
  return (
    <span className="verified" title={label} aria-label={label}>
      <LuBadgeCheck aria-hidden="true" />
    </span>
  );
}

export function TechCard({ tech, rating, issueLabel, quote }) {
  return (
    <a className="card tech-card" href={`#/tech/${tech.id}${issueLabel ? `?issue=${issueLabel.id}` : ""}`}>
      <div className="row" style={{ alignItems: "flex-start" }}>
        <div className="avatar" aria-hidden="true">{tech.initials}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="tech-name">{tech.name}<Verified /></div>
          <div className="meta">
            <span>{tech.shop}</span>
          </div>
          <div className="meta" style={{ marginTop: 2 }}>
            <Stars rating={rating.rating} count={rating.count} />
            <span className="dot" />
            <span className="num">{tech.area} · {tech.km} km</span>
          </div>
        </div>
      </div>
      <div className="price-row">
        <div>
          <div className="lbl">{issueLabel ? `${issueLabel.label} repair from` : "Warranty"}</div>
          <div className="val num">{issueLabel ? rs(quote) : `${tech.warranty} days`}</div>
        </div>
        <span className="slot"><LuClock aria-hidden="true" />{tech.next}</span>
      </div>
    </a>
  );
}

export function Sheet({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="grabber" />
        <h2 style={{ marginBottom: 16 }}>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <LuCircleCheck aria-hidden="true" />
      {toast}
    </div>
  );
}

export function PriceSlip({ b, title = "Repair slip", lines, warranty }) {
  return (
    <div className="slip">
      <div className="slip-head">
        <div>
          <div className="slip-title">{title.toUpperCase()}</div>
          {lines?.sub && <div style={{ fontSize: 14, marginTop: 4 }}>{lines.sub}</div>}
        </div>
        <span className="stamp"><LuBadgeCheck aria-hidden="true" />PRICE AGREED</span>
      </div>
      <div className="slip-line"><span>Technician quote</span><span>{rs(b.quote)}</span></div>
      <div className="slip-line"><span>Booking fee</span><span>{rs(b.fee)}</span></div>
      <div className="slip-total"><span>You pay</span><strong>{rs(b.total)}</strong></div>
      {warranty && <div className="slip-note">{warranty}</div>}
    </div>
  );
}

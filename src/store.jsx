import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { STATUSES } from "./data.js";

const KEY = "sow-demo-v1";
const initial = {
  profile: { name: "", phone: "", model: "" },
  bookings: [],
  myReviews: {}, // techId -> [{rating,text,name,ago}]
  application: null,
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...initial, ...JSON.parse(raw) } : initial;
  } catch {
    return initial;
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable: demo keeps working in memory */
    }
  }, [state]);

  const notify = useCallback((msg) => {
    clearTimeout(timer.current);
    setToast(msg);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const api = useMemo(() => ({
    state,
    toast,
    notify,
    saveProfile: (p) => setState((s) => ({ ...s, profile: { ...s.profile, ...p } })),
    addBooking: (b) => {
      const id = "SOW-" + String(Math.floor(1000 + Math.random() * 9000));
      const booking = { ...b, id, status: 0, createdAt: Date.now(), history: [Date.now()] };
      setState((s) => ({ ...s, bookings: [booking, ...s.bookings] }));
      return id;
    },
    advance: (id) => setState((s) => ({
      ...s,
      bookings: s.bookings.map((b) => b.id === id && !b.cancelled && b.status < STATUSES.length - 1
        ? { ...b, status: b.status + 1, history: [...b.history, Date.now()], completedAt: b.status + 1 === STATUSES.length - 1 ? Date.now() : b.completedAt }
        : b),
    })),
    cancel: (id) => setState((s) => ({ ...s, bookings: s.bookings.map((b) => (b.id === id ? { ...b, cancelled: true } : b)) })),
    rate: (id, techId, rating, text) => setState((s) => ({
      ...s,
      bookings: s.bookings.map((b) => (b.id === id ? { ...b, review: { rating, text } } : b)),
      myReviews: { ...s.myReviews, [techId]: [{ name: s.profile.name || "You", rating, text, ago: "Just now" }, ...(s.myReviews[techId] || [])] },
    })),
    apply: (form) => setState((s) => ({ ...s, application: { ...form, submittedAt: Date.now() } })),
    reset: () => setState(initial),
  }), [state, toast, notify]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);

// Technician rating including reviews left in this demo
export function liveRating(tech, myReviews) {
  const mine = myReviews[tech.id] || [];
  const count = tech.reviews + mine.length;
  const sum = tech.rating * tech.reviews + mine.reduce((a, r) => a + r.rating, 0);
  return { rating: Math.round((sum / count) * 10) / 10, count, list: [...mine, ...tech.reviewList] };
}

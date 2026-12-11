import { useRoute } from "./router.js";
import { Footer, TabBar, TopNav, Toast } from "./components/ui.jsx";
import Home from "./pages/Home.jsx";
import Find from "./pages/Find.jsx";
import Tech from "./pages/Tech.jsx";
import Book from "./pages/Book.jsx";
import Bookings from "./pages/Bookings.jsx";
import Booking from "./pages/Booking.jsx";
import Account from "./pages/Account.jsx";
import Join from "./pages/Join.jsx";
import Verify from "./pages/Verify.jsx";

export default function App() {
  const { path, parts, query } = useRoute();
  const [a, b] = parts;

  let page;
  let nav = true;
  if (!a) page = <Home />;
  else if (a === "find") page = <Find query={query} key={query.issue || "all"} />;
  else if (a === "tech" && b) { page = <Tech id={b} query={query} />; nav = false; }
  else if (a === "book" && b) { page = <Book id={b} query={query} key={b + (query.issue || "")} />; nav = false; }
  else if (a === "bookings" && b) page = <Booking id={b} />;
  else if (a === "bookings") page = <Bookings />;
  else if (a === "account") page = <Account />;
  else if (a === "join") page = <Join />;
  else if (a === "verify") page = <Verify />;
  else page = <Home />;

  return (
    <div className={"app" + (nav ? "" : " has-cta")}>
      <TopNav path={path} />
      {page}
      {(path === "/" || ["find", "verify", "join", "account", "bookings"].includes(a)) && <Footer deskOnly={path !== "/"} />}
      {nav && <TabBar path={path} />}
      <Toast />
    </div>
  );
}

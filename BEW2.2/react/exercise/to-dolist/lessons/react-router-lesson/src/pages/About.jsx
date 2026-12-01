import { Link } from "react-router";

const ROUTE_MAP = [
  { path: "/", to: "/", page: "Home" },
  { path: "/about", to: "/about", page: "About" },
  { path: "/blog", to: "/blog", page: "Blog" },
  { path: "/blog/:id", to: "/blog/1", page: "BlogPost" },
  { path: "/blog/:id/comments", to: "/blog/1/comments", page: "Comments", nested: true },
];

const APIS = [
  "BrowserRouter",
  "Routes + Route",
  "NavLink",
  "useParams",
  "useNavigate",
  "Outlet + useOutletContext",
];

const PRINCIPLES = [
  {
    num: "01",
    title: "The URL is the state",
    text: "Every screen you can see has an address you can share, bookmark and revisit.",
  },
  {
    num: "02",
    title: "Components are pages",
    text: "A route is just a pairing of a path and an element — swapping pages is swapping components.",
  },
  {
    num: "03",
    title: "Nesting is layout",
    text: "Child routes render inside their parent’s Outlet, so comments live beneath the post they belong to.",
  },
];

const About = () => (
  <section className="about">
    <header className="page-head">
      <p className="overline">Colophon</p>
      <h1>About</h1>
      <p className="lede">
        Simple Blog is a study project: the smallest site that still exercises every
        core idea in React Router. The posts are field notes about the very code that
        renders them — read one, then watch the address bar prove it.
      </p>
    </header>

    <div className="about-grid">
      <div className="about-copy">
        <h2>What it demonstrates</h2>
        <p>
          The navbar stays mounted while pages swap beneath it, and each NavLink knows
          whether its destination is active. The archive links into a dynamic segment,
          <code>/blog/:id</code>, where one BlogPost component serves all three posts
          by reading the id with useParams.
        </p>
        <p>
          Comments are a nested route: they render inside the post’s Outlet at
          <code>/blog/:id/comments</code>, share the same id, and receive the thread’s
          state through useOutletContext — which is why anything you post is still
          there when you navigate away and back.
        </p>
        <div className="chip-row">
          {APIS.map((api) => (
            <span className="chip chip-static" key={api}>{api}</span>
          ))}
        </div>
      </div>

      <aside className="route-map">
        <h2>Route map</h2>
        <p className="route-hint">Click any path to visit it</p>
        {ROUTE_MAP.map((route) => (
          <Link
            className={route.nested ? "route-row nested" : "route-row"}
            to={route.to}
            key={route.path}
          >
            <span className="route-path">
              {route.nested ? "└ " : ""}{route.path}
            </span>
            <span className="route-page">{route.page}</span>
          </Link>
        ))}
      </aside>
    </div>

    <div className="principles">
      {PRINCIPLES.map((principle) => (
        <div className="principle" key={principle.num}>
          <span className="principle-num">{principle.num}</span>
          <h3>{principle.title}</h3>
          <p>{principle.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
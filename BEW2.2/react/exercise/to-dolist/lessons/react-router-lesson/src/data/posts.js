const posts = [
  {
    id: 1,
    title: "First Post",
    subtitle: "Hello, BrowserRouter",
    tag: "Setup",
    accent: "editor",
    date: "Nov 12, 2026",
    minutes: 3,
    excerpt:
      "One HTML document, five addresses, zero reloads — how BrowserRouter and the history API keep the whole site in sync.",
    body: [
      "A single-page app only ships one HTML document, so the trick is keeping the interface in sync with the address bar. BrowserRouter wraps the whole app and listens to the HTML5 history API: every time the URL changes, it re-renders whichever branch of the route tree matches.",
      "Inside it, Routes looks at the current location and picks the single best-matching Route. Each Route pairs a path with an element — path=\"/\" renders Home, path=\"/about\" renders About. No page reloads, no server round-trips, just components swapping in place.",
      "The navigation bar sits outside Routes so it never unmounts. NavLink reads the router’s context to know whether its destination is active, which is how the little underline under “Blog” always knows where you are.",
    ],
  },
  {
    id: 2,
    title: "Second Post",
    subtitle: "Dynamic segments & useParams",
    tag: "Params",
    accent: "cobalt",
    date: "Nov 18, 2026",
    minutes: 4,
    excerpt:
      "One component, three addresses: how :id turns a static route into a wildcard, and why params always arrive as strings.",
    body: [
      "Hard-coding a route for every post would not scale past post three. A dynamic segment — the :id in path=\"/blog/:id\" — is a wildcard with a name: /blog/1, /blog/2 and /blog/3 all render the same BlogPost component.",
      "Inside the component, useParams() hands back whatever the URL captured, so { id } is “1”, “2” or “3”. Note the quotes: params are always strings, which is why this page converts with Number(id) before looking the post up.",
      "The back button uses useNavigate, the imperative cousin of <Link>. Clicking it calls navigate(\"/blog\") and pushes a new entry onto the history stack — the same journey a link would take, triggered from code.",
    ],
  },
  {
    id: 3,
    title: "Third Post",
    subtitle: "Nested routes & the Outlet",
    tag: "Nesting",
    accent: "moss",
    date: "Nov 24, 2026",
    minutes: 4,
    excerpt:
      "Comments belong to their post, so the route tree says so — a child route, an Outlet slot, and context that keeps your thread alive.",
    body: [
      "Comments belong to a post, so the route tree should say so. Declaring <Route path=\"comments\"> inside the /blog/:id route makes the full path /blog/:id/comments — and keeps the post on screen while the comments render beneath it.",
      "The parent decides where children appear by rendering <Outlet />. Think of it as a slot: when the URL ends in /comments, React Router drops the Comments component into that slot; otherwise the slot stays empty and the post reads clean.",
      "Because the child lives under the same :id segment, useParams() inside Comments returns the very same id — no prop drilling required. And with useOutletContext, the parent hands the thread’s state straight down, which is exactly how the box below remembers what you wrote.",
    ],
  },
];

export const getPost = (id) => posts.find((post) => post.id === Number(id));

export const seedComments = {
  1: [
    {
      id: "c1",
      author: "Maya Okafor",
      time: "Nov 13",
      text: "The history-API detail finally made it click for me — the URL is the state, and the router just listens to it.",
    },
    {
      id: "c2",
      author: "Jonas Lindqvist",
      time: "Nov 16",
      text: "I kept putting <Routes> outside <BrowserRouter> and wondering why nothing rendered. This post would have saved me an evening.",
    },
  ],
  2: [
    {
      id: "c3",
      author: "Priya Raman",
      time: "Nov 19",
      text: "Reminder to self: params are always strings. Number(id) before comparing, every single time.",
    },
    {
      id: "c4",
      author: "Theo Marchetti",
      time: "Nov 21",
      text: "Would love a follow-up on search params — useSearchParams feels like the sibling everyone forgets about.",
    },
  ],
  3: [
    {
      id: "c5",
      author: "Ana Sofía Reyes",
      time: "Nov 24",
      text: "The moment I moved the comments route inside the post route, useParams just worked. Nesting does more than I thought.",
    },
    {
      id: "c6",
      author: "Kenji Watanabe",
      time: "Nov 25",
      text: "Outlet as a “slot” is the best mental model I’ve seen for it. Stealing this for my study notes.",
    },
  ],
};

export default posts;
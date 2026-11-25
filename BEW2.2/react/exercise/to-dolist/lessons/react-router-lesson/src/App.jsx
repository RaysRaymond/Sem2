import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";
import "./App.css";
import Navigation from "./Navigation";

/*definition:

1. Browser Router: we're renaming it to router for simplicity, it uses the html 5 history api to keep your ui in sync with the url.

2. routes: this is a component that allows us to define multiple routes.

3.route: this component is used to define a single route.
*/

//a single route is the homepage, it usually follows with only a slash. /home instead of /home/about

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About</h1>;
}

function Blog() {
  return <h1>Blog page</h1>;
}

//you have three sample components, and

const App = () => {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/" element={<About />} />
        <Route path="/" element={<Blog />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

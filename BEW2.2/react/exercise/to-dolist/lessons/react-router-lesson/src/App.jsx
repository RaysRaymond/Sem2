import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";
import "./App.css";
import Navigation from "./components/Navigation.jsx";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import "./App.css";
import Comments from "./components/Comments.jsx";

/*definition:

1. Browser Router: we're renaming it to router for simplicity, it uses the html 5 history api to keep your ui in sync with the url.

2. routes: this is a component that allows us to define multiple routes.

3.route: this component is used to define a single route.
*/

//a single route is the homepage, it usually follows with only a slash. /home instead of /home/about

//you have three sample components, and

const App = () => {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />}></Route>
        <Route path="comments" element={<Comments />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

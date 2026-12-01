import { NavLink, useLocation } from "react-router";

const Navigation = () => {
  const { pathname } = useLocation();
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <NavLink
          end
          to="/"
          className={({ isActive }) => (isActive ? "navbar-brand active" : "navbar-brand")}
        >
          <span className="brand-mark" aria-hidden="true">¶</span>
          Simple Blog
        </NavLink>
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink
              end
              to="/"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/blog"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Blog
            </NavLink>
          </li>
        </ul>
        <span className="nav-path" title="Current router location">
          <span className="nav-dot" aria-hidden="true" />
          {pathname}
        </span>
      </div>
    </nav>
  );
};

export default Navigation;
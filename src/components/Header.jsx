import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Icon from "./Icons";
const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Tales", "/tales"],
  ["Kaleidoscope", "/kaleidoscope"],
  ["Magazines", "/magazines"],
  ["Membership", "/membership"],
  ["Contact Us", "/contact"],
  ["Subscription", "/subscription"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Calcutta Chronicle home">
          <img src="/images/logo.jpg" alt="Calcutta Chronicle" />
        </Link>
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
        <nav
          className={"main-nav " + (open ? "is-open" : "")}
          aria-label="Main navigation"
        >
          {links.map(([name, to]) => (
            <NavLink key={to} to={to}>
              {name}
            </NavLink>
          ))}
          <NavLink to="/login" className="button primary login">
            LOGIN
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

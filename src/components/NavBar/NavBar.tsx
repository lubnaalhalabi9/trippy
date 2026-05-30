import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { NavBarProps } from "../../interfaces";
import "./NavBar.css"

const NavBar = ({ logo, items, btn } : NavBarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <h1>{logo}</h1>

      {/* Desktop menu */}
      <div className="nav-desktop">
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              <NavLink className={({ isActive }) => isActive ? "active" : ""} to={item.path}>
                {item.icon} {item.content}
              </NavLink>
            </li>
          ))}
        </ul>
        <button><Link to={btn.path}>{btn.content}</Link></button>
      </div>

      {/* Hamburger button */}
      <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="nav-mobile">
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                <NavLink
                  className={({ isActive }) => isActive ? "active" : ""}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.icon} {item.content}
                </NavLink>
              </li>
            ))}
          </ul>
          <button onClick={() => setMenuOpen(false)}>
            <Link to={btn.path}>{btn.content}</Link>
          </button>
        </div>
      )}
    </nav>
  )
}

export default NavBar

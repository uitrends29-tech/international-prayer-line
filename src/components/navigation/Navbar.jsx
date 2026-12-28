
import { Link, NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

import { navigationData } from "../../data/navigationData";
import "../../styles/components/Navbar.css";

export default function Navbar() {
  return (
    <nav className="main-navbar">
      <div className="navbar-container">

        {navigationData.map((menu) => (
          <div
            className={`nav-item ${
              menu.children.length ? "has-dropdown" : ""
            }`}
            key={menu.path}
          >
            <NavLink
              to={menu.path}
              end={menu.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <span>{menu.title}</span>

              {menu.children.length > 0 && (
                <ChevronDown size={12} className="nav-chevron" />
              )}
            </NavLink>

            {menu.children.length > 0 && (
              <div className="dropdown-menu">
                {menu.children.map((child) => (
                  <Link
                    to={child.path}
                    className="dropdown-link"
                    key={child.path}
                  >
                    {child.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

      </div>
    </nav>
  );
}

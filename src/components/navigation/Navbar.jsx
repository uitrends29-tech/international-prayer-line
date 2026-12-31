
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { navigationData } from "../../data/navigationData";
import "../../styles/components/Navbar.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenu = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (path) => {
    setOpenDropdown((current) =>
      current === path ? null : path
    );
  };

  return (
    <nav className="main-navbar">
      <div className="navbar-container">

        {/* DESKTOP / TABLET NAVIGATION */}
        <div className="desktop-navigation">
          {navigationData.map((menu) => (
            <div
              className={`nav-item ${
                menu.children?.length ? "has-dropdown" : ""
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

                {menu.children?.length > 0 && (
                  <ChevronDown
                    size={13}
                    className="nav-chevron"
                  />
                )}
              </NavLink>

              {menu.children?.length > 0 && (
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

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION PANEL */}
      <div
        className={`mobile-navigation ${
          mobileOpen ? "mobile-navigation-open" : ""
        }`}
      >
        <div className="mobile-navigation-inner">

          {navigationData.map((menu) => (
            <div
              className={`mobile-nav-item ${
                openDropdown === menu.path ? "mobile-dropdown-open" : ""
              }`}
              key={menu.path}
            >
              <div className="mobile-nav-row">
                <NavLink
                  to={menu.path}
                  end={menu.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {menu.title}
                </NavLink>

                {menu.children?.length > 0 && (
                  <button
                    type="button"
                    className="mobile-dropdown-toggle"
                    onClick={() => toggleDropdown(menu.path)}
                    aria-label={`Toggle ${menu.title} submenu`}
                    aria-expanded={openDropdown === menu.path}
                  >
                    <ChevronDown size={18} />
                  </button>
                )}
              </div>

              {menu.children?.length > 0 && (
                <div className="mobile-dropdown-menu">
                  {menu.children.map((child) => (
                    <Link
                      to={child.path}
                      className="mobile-dropdown-link"
                      key={child.path}
                      onClick={closeMenu}
                    >
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

        </div>
      </div>

      {/* MOBILE BACKDROP */}
      {mobileOpen && (
        <button
          type="button"
          className="mobile-nav-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}
    </nav>
  );
}

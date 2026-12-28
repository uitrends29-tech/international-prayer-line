
import { Link } from "react-router-dom";
import { HeartHandshake, ArrowRight } from "lucide-react";

import Navbar from "../navigation/Navbar";
import "../../styles/components/Header.css";

export default function Header() {
  return (
    <header className="site-header">

      {/* Main Header */}
      <div className="header-main">
        <div className="header-container">

          {/* Left: Logo and Website Name */}
          <Link to="/" className="header-brand">
            <img
              src="/images/logo.jpg"
              alt="International Prayer Line"
              className="brand-logo"
            />

            <div className="brand-content">
              <h1>INTERNATIONAL PRAYER LINE</h1>
              <p>United in Prayer • Connected in Christ</p>
            </div>
          </Link>

          {/* Right: Header Actions */}
          <div className="header-actions">

            <Link
              to="/prayer-tower/online-prayer-tower"
              className="header-prayer-link"
            >
              <HeartHandshake size={17} />
              <span>Prayer Support</span>
            </Link>

            <Link
              to="/donation/online-donation"
              className="header-donate-link"
            >
              Donate Now
              <ArrowRight size={15} />
            </Link>

          </div>
        </div>
      </div>

      {/* Navigation */}
      <Navbar />

    </header>
  );
}

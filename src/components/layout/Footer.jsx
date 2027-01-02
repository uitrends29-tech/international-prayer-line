
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  HeartHandshake,
  ArrowUpRight,
  Globe2,
  Heart,
} from "lucide-react";

import "../../styles/components/Footer.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Founder", path: "/founder" },
  { label: "Prayer Request", path: "/prayer-request" },
  { label: "Contact Us", path: "/about/contact-us" },
];

const ministryLinks = [
  { label: "Prayer Tower", path: "/prayer-tower" },
  { label: "Baby Blessing", path: "/baby-blessing" },
  { label: "Divine Healing", path: "/divine-healing" },
  { label: "Deliverance", path: "/deliverance" },
  { label: "Anointing", path: "/anointing" },
  { label: "Family Blessings", path: "/family-blessings" },
];

const phoneNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="container footer-grid">

          {/* ABOUT */}
          <div className="footer-about">
            <div className="footer-brand-icon">
              <HeartHandshake size={27} />
            </div>

            <h2>INTERNATIONAL PRAYER LINE</h2>
            <h4>GOD'S FAMILY – THE UNIVERSAL FAMILY</h4>

            <p>
              A Worldwide Christian Prayer, Healing, Deliverance,
              Anointing and Salvation Ministry.
            </p>

            <div className="footer-motto">
              WE LOVE, WE CARE, WE SHARE AND WE PRAY.
            </div>

            <div className="footer-worldwide">
              <Globe2 size={17} />
              <span>United in Prayer Across the World</span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <span className="footer-heading-line" />

            <ul>
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path}>
                    <ArrowUpRight size={14} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* MINISTRIES */}
          <div className="footer-links">
            <h3>Our Ministries</h3>
            <span className="footer-heading-line" />

            <ul>
              {ministryLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path}>
                    <ArrowUpRight size={14} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get in Touch</h3>
            <span className="footer-heading-line" />

            <div className="footer-contact-list">
              {phoneNumbers.map((phone) => (
                <a href={`tel:${phone.replace(/\s/g, "")}`} key={phone}>
                  <Phone size={16} />
                  <span>{phone}</span>
                </a>
              ))}

              <a href="mailto:godsfamily2001@gmail.com">
                <Mail size={16} />
                <span>godsfamily2001@gmail.com</span>
              </a>

              <div className="footer-address">
                <MapPin size={17} />
                <span>
                  GOD'S FAMILY PRAYER TOWER,
                  Indira Super Specialty Hospital,
                  Silk Mill, Katpadi Road,
                  Vellore – 632007,
                  Tamil Nadu, India.
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            © {new Date().getFullYear()} INTERNATIONAL PRAYER LINE –
            GOD'S FAMILY. All Rights Reserved.
          </p>

          <p className="footer-made-with">
            Made with <Heart size={15} fill="currentColor" /> for God's Glory.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


import {
  Phone,
  Mail,
  MapPin,
  UserRound,
  MessageCircle,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/components/PrayerContactDetails.css";

const phoneNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const emailAddresses = [
  "godsfamily2000@gmail.com",
  "godsfamily2001@gmail.com",
];

function ContactHeading({ icon: Icon, label, title }) {
  return (
    <div className="contact-column-heading">
      <div className="contact-heading-icon">
        <Icon size={19} strokeWidth={1.8} />
      </div>

      <div>
        <span>{label}</span>
        <h3>{title}</h3>
      </div>
    </div>
  );
}

export default function PrayerContactDetails() {
  return (
    <section className="prayer-contact-details">
      <div className="prayer-contact-details-container">

        {/* SECTION HEADER */}
        <div className="contact-section-header">
          <span className="contact-section-eyebrow">
            <MessageCircle size={15} />
            CONNECT WITH OUR MINISTRY
          </span>

          <h2>We Are Here to Hear From You</h2>

          <p>
            Reach out to us for prayer support, enquiries and ministry
            communication.
          </p>
        </div>

        {/* CONTACT PANEL */}
        <div className="contact-information-panel">

          {/* HELPLINE */}
          <div className="contact-information-column">
            <ContactHeading
              icon={Phone}
              label="CALL OR MESSAGE"
              title="24/7 PRAYER HELPLINE – MOBILE / WHATSAPP"
            />

            <div className="contact-information-content">
              {phoneNumbers.map((number) => {
                const digits = number.replace(/\D/g, "");

                return (
                  <div className="contact-phone-row" key={number}>
                    <a href={`tel:+${digits}`} className="contact-detail-link">
                      {number}
                    </a>

                    <a
                      href={`https://wa.me/${digits}`}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-action-link"
                      aria-label={`WhatsApp ${number}`}
                    >
                      <MessageCircle size={16} />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* EMAIL */}
          <div className="contact-information-column">
            <ContactHeading
              icon={Mail}
              label="WRITE TO US"
              title="EMAIL ADDRESSES"
            />

            <div className="contact-information-content">
              {emailAddresses.map((email) => (
                <a
                  href={`mailto:${email}`}
                  className="contact-email-row"
                  key={email}
                >
                  <span>{email}</span>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* ADDRESS */}
          <div className="contact-information-column">
            <ContactHeading
              icon={MapPin}
              label="FIND OUR MINISTRY"
              title="OUR MINISTRY ADDRESS"
            />

            <div className="contact-information-content contact-address-content">
              <h4>GOD’S FAMILY PRAYER TOWER</h4>

              <p>
                Indira Super Specialty Hospital, Silk Mill,
                <br />
                Near Millennium Plaza and Rangalaya Hotel,
                <br />
                Katpadi Road, Vellore – 632007,
                <br />
                Tamil Nadu, India.
              </p>
            </div>
          </div>

          {/* FOUNDER */}
          <div className="contact-information-column">
            <ContactHeading
              icon={UserRound}
              label="MINISTRY LEADERSHIP"
              title="FOUNDER AND PRESIDENT"
            />

            <div className="contact-information-content contact-founder-content">
              <h4>Pastor P. R. Pani</h4>

              <span className="contact-founder-divider" />

              <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</p>
            </div>
          </div>

        </div>

        {/* AVAILABILITY NOTE */}
        <div className="contact-availability-note">
          <Clock3 size={17} />

          <p>
            <strong>Note:</strong> Prayer support is offered through our
            ministry contact channels. Please contact us to confirm the
            availability of a prayer counsellor or to receive an online
            meeting link.
          </p>
        </div>

      </div>
    </section>
  );
}


import { Phone, MessageCircle, HeartHandshake } from "lucide-react";
import "../../styles/components/PrayerContactSection.css";

const prayerContacts = [
  {
    number: "+91 87540 54789",
    tel: "+918754054789",
    whatsapp: "918754054789",
  },
  {
    number: "+91 96774 86631",
    tel: "+919677486631",
    whatsapp: "919677486631",
  },
  {
    number: "+91 81240 13328",
    tel: "+918124013328",
    whatsapp: "918124013328",
  },
  {
    number: "+91 87546 85724",
    tel: "+918754685724",
    whatsapp: "918754685724",
  },
];

export default function PrayerContactSection() {
  return (
    <section className="prayer-contact-section">
      <div className="prayer-contact-container">

        <div className="prayer-contact-heading">
          <span className="section-eyebrow">WE ARE HERE FOR YOU</span>

          <h2>
            Need Prayer or Spiritual Support?
          </h2>

          <p>
            Reach out to our prayer team. We welcome your prayer requests
            and would be glad to stand with you in prayer.
          </p>
        </div>

        <div className="prayer-contact-grid">
          {prayerContacts.map((contact, index) => (
            <article className="prayer-contact-card" key={contact.tel}>
              <div className="prayer-contact-number">
                <span className="contact-number-label">
                  PRAYER SUPPORT {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{contact.number}</h3>
              </div>

              <div className="prayer-contact-actions">
                <a
                  href={`tel:${contact.tel}`}
                  className="contact-call-button"
                  aria-label={`Call ${contact.number}`}
                >
                  <Phone size={15} />
                  Call
                </a>

                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                    "Hello, I would like to request prayer and spiritual support."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-button"
                  aria-label={`WhatsApp ${contact.number}`}
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="prayer-contact-note">
          <HeartHandshake size={18} />
          <span>
            Whatever your situation, you are welcome to reach out to us.
          </span>
        </div>

      </div>
    </section>
  );
}

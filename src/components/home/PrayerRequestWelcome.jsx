
import {
  HeartHandshake,
  MessageCircle,
  Phone,
  HeartPulse,
  Users,
  Baby,
  ShieldCheck,
  Flame,
  Heart,
  HandHeart,
  Cross,
  Sparkles,
  Video,
  Info,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/components/PrayerRequestWelcome.css";

const prayerSupport = [
  {
    icon: HeartHandshake,
    title: "Personal Prayer",
    description: "Personal prayer and intercession.",
  },
  {
    icon: Users,
    title: "Family Prayer",
    description: "Family prayer and special prayer requests.",
  },
  {
    icon: HeartPulse,
    title: "Divine Healing",
    description: "Divine healing and spiritual encouragement prayers.",
  },
  {
    icon: Baby,
    title: "Baby Blessing",
    description: "Baby blessing and child-conception prayer.",
  },
  {
    icon: ShieldCheck,
    title: "Deliverance",
    description: "Deliverance and spiritual renewal prayers.",
  },
  {
    icon: Flame,
    title: "Holy Spirit Anointing",
    description: "Prayer for the baptism and anointing of the Holy Spirit.",
  },
  {
    icon: Heart,
    title: "Divine Peace",
    description: "Prayer for divine peace and family restoration.",
  },
  {
    icon: HandHeart,
    title: "Divine Protection",
    description: "Prayer for protection, wisdom and guidance.",
  },
  {
    icon: Cross,
    title: "Salvation",
    description: "Prayer for forgiveness, repentance and salvation.",
  },
];

const prayerNumbers = [
  "8754054789",
  "9677486631",
  "8124013328",
  "8754685724",
];

export default function PrayerRequestWelcome() {
  return (
    <section className="prayer-welcome-section">
      <div className="prayer-welcome-container">

        {/* SECTION HEADING */}
        <div className="prayer-welcome-header">
          <span className="prayer-welcome-eyebrow">
            <HeartHandshake size={16} />
            WELCOME TO OUR INTERNATIONAL PRAYER LINE
          </span>

          <h2>
            Welcome to Our
            <span> International Prayer Line</span>
          </h2>

          <div className="prayer-welcome-highlight">
            <Sparkles size={18} />
            <h3>YOUR PRAYER REQUEST IS PRECIOUS TO US!</h3>
            <Sparkles size={18} />
          </div>
        </div>

        {/* WELCOME MESSAGE AND WHATSAPP CTA */}
        <div className="prayer-welcome-content">
          <div className="prayer-welcome-message">
            <span className="prayer-message-label">
              DEAR BELOVED FRIEND
            </span>

            <div className="prayer-welcome-questions">
              <p>
                Are you searching for someone who will listen to your
                problems and pray for you?
              </p>

              <p>
                Are you passing through a difficult situation and longing
                for divine intervention?
              </p>

              <p>
                Are you praying for healing, a child, family restoration,
                deliverance, spiritual anointing, peace of mind or salvation?
              </p>

              <p>
                Do you feel helpless because your problems seem greater
                than your strength?
              </p>
            </div>

            <h3 className="prayer-welcome-hope">
              Please do not lose hope.
            </h3>

            <p className="prayer-welcome-invitation">
              We warmly invite you to connect with
              <strong> INTERNATIONAL PRAYER LINE – GOD’S FAMILY.</strong>
            </p>

            <p className="prayer-welcome-description">
              Our prayer ministry welcomes prayer requests from individuals
              and families throughout India and other countries.
            </p>

            <p className="prayer-welcome-description">
              You may contact us through mobile calls and WhatsApp to share
              your prayer requests. You may also enquire about joining our
              online prayer meetings through Google Meet and Zoom.
            </p>
          </div>

          <div className="prayer-welcome-side">
            <div className="prayer-side-icon">
              <MessageCircle size={31} />
            </div>

            <span>YOU ARE NOT ALONE</span>

            <h3>
              Come with Your Burdens.
              <span> Let Us Seek the Lord Together!</span>
            </h3>

            <p>
              Come with your burdens. Come with your tears. Come with your
              hopes and prayer requests. Let us seek the Lord together!
            </p>

            <a
              href={`https://wa.me/91${prayerNumbers[0]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="prayer-welcome-whatsapp"
            >
              <MessageCircle size={18} />
              Share Your Prayer Request
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* PRAYER SUPPORT ITEMS */}
        <div className="prayer-support-heading">
          <span />
          <h3>Our Prayer Ministry Desires to Stand With You Through</h3>
          <span />
        </div>

        <div className="prayer-support-grid">
          {prayerSupport.map((item) => {
            const Icon = item.icon;

            return (
              <div className="prayer-support-item" key={item.title}>
                <div className="prayer-support-icon">
                  <Icon size={21} />
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* IMPORTANT NOTE */}
        <div className="prayer-important-note">
          <div className="prayer-note-icon">
            <Info size={22} />
          </div>

          <div>
            <h3>PLEASE REMEMBER:</h3>
            <p>
              God's timing, wisdom and purposes are perfect. We pray with
              faith and hope, trusting in His grace and sovereignty. We do
              not claim that every prayer will result in an immediate or
              guaranteed miracle.
            </p>
          </div>
        </div>

        {/* PRAYER HELPLINE */}
        <div className="prayer-helpline">
          <div className="prayer-helpline-heading">
            <div className="prayer-helpline-icon">
              <Phone size={23} />
            </div>

            <div>
              <span>PRAYER HELP PHONE NUMBER – WHATSAPP NO.</span>
              <h3>Prayer Help & WhatsApp Helpline</h3>
              <p>
                Connect with our prayer ministry through calls or WhatsApp.
              </p>
            </div>
          </div>

          <div className="prayer-helpline-numbers">
            {prayerNumbers.map((number) => (
              <div className="prayer-helpline-number" key={number}>
                <strong>+91 {number}</strong>

                <div className="prayer-number-actions">
                  <a href={`tel:+91${number}`} aria-label={`Call ${number}`}>
                    <Phone size={15} />
                    Call
                  </a>

                  <a
                    href={`https://wa.me/91${number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${number}`}
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

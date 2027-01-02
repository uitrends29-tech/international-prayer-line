import {
  Video,
  Users,
  HeartHandshake,
  HeartPulse,
  Baby,
  ShieldCheck,
  Flame,
  Heart,
  BriefcaseBusiness,
  Cross,
  Globe2,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/components/OnlinePrayerSection.css";
import SEO from "../common/SEO";

const meetingPurposes = [
  { icon: HeartHandshake, text: "Personal and family intercession" },
  { icon: HeartPulse, text: "Special healing prayer meetings" },
  { icon: Baby, text: "Baby blessing prayer meetings" },
  { icon: ShieldCheck, text: "Deliverance and spiritual renewal prayers" },
  { icon: Flame, text: "Holy Spirit anointing and spiritual growth prayers" },
  { icon: Heart, text: "Prayer for peace and family restoration" },
  { icon: Users, text: "Prayer for children, parents and young people" },
  {
    icon: BriefcaseBusiness,
    text: "Prayer for employment and financial difficulties",
  },
  { icon: Cross, text: "Prayer for salvation and spiritual maturity" },
  { icon: Globe2, text: "Prayer for the nations and the whole world" },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

export default function OnlinePrayerSection() {
  return (
    <>
      <SEO
        title="International Prayer Tower"
        description="Connect with International Prayer Line – God's Family through our International Prayer Tower. Share your prayer requests and join us in prayer for healing, peace, protection, family blessings and God's guidance."
        path="/prayer-tower/online-prayer-tower"
      />

      <section className="online-prayer-section">
        <div className="online-prayer-container">
          <div className="online-prayer-heading">
            <span className="online-prayer-eyebrow">
              <Video size={16} />
              OUR INTERNATIONAL ONLINE PRAYER MEETINGS
            </span>

            <h2>
              Let Us Unite Our Hearts
              <span> in Prayer!</span>
            </h2>

            <p>
              We welcome individuals and families from different countries to
              join our international online prayer meetings through Google Meet
              and Zoom. Together, we can pray, encourage one another and grow in
              faith through Jesus Christ.
            </p>
          </div>

          <div className="online-prayer-content">
            <div className="online-prayer-platform-card">
              <div className="online-prayer-platform-icon">
                <Video size={28} />
              </div>

              <span className="online-prayer-platform-label">
                UNITED THROUGH FAITH
              </span>

              <h3>
                One Prayer Family.
                <br />
                One Faith in Jesus.
              </h3>

              <p>
                Wherever you are in the world, you are welcome to become part of
                our online prayer fellowship. Let us bring our needs before God
                and pray for one another.
              </p>

              <div className="online-prayer-platforms">
                <span>Google Meet</span>
                <span>Zoom Meetings</span>
              </div>

              <div className="online-prayer-platform-note">
                <Users size={17} />
                <span>Open to individuals and families worldwide</span>
              </div>
            </div>

            <div className="online-prayer-purposes">
              <div className="online-prayer-list-heading">
                <h3>Our Prayer Meeting Purposes</h3>
                <span>10 SPECIAL PRAYER AREAS</span>
              </div>

              <div className="online-prayer-purpose-grid">
                {meetingPurposes.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div className="online-prayer-purpose" key={item.text}>
                      <span className="online-prayer-purpose-icon">
                        <Icon size={19} />
                      </span>

                      <span className="online-prayer-purpose-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <p>{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="online-prayer-emergency">
            <div className="online-prayer-emergency-intro">
              <span className="online-prayer-emergency-icon">
                <MessageCircle size={24} />
              </span>

              <div>
                <span>WE ARE HERE TO PRAY WITH YOU</span>
                <h3>Need Emergency Prayer Support?</h3>
                <p>Contact our prayer team for prayer help and support.</p>
              </div>
            </div>

            <div className="online-prayer-emergency-numbers">
              {prayerNumbers.map((number) => (
                <div className="online-prayer-emergency-number" key={number}>
                  <strong>{number}</strong>

                  <div>
                    <a href={`tel:${number}`} aria-label={`Call ${number}`}>
                      <Phone size={15} />
                    </a>

                    <a
                      href={`https://wa.me/${number.replace("+", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`WhatsApp ${number}`}
                    >
                      <MessageCircle size={15} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="online-prayer-bottom-note">
            <HeartHandshake size={17} />
            Your prayer request is precious to us. Let us stand together in
            faith and prayer.
          </p>
        </div>
      </section>
    </>
  );
}

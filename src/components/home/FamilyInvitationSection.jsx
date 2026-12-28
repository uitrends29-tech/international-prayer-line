
import {
  HeartHandshake,
  Heart,
  HeartPulse,
  HandHeart,
  Users,
  BookOpen,
  Cross,
  Sparkles,
  Globe2,
  MessageCircle,
  HelpingHand,
  Church,
} from "lucide-react";

import "../../styles/components/FamilyInvitationSection.css";

const invitationItems = [
  {
    icon: Church,
    label: "CHRISTIAN BELIEVERS",
    text: "If you are a Christian believer, we warmly welcome you to join us in prayer and Christian fellowship.",
  },
  {
    icon: BookOpen,
    label: "SEEKING GOD",
    text: "If you are searching for God, we invite you to know more about Jesus Christ and discover the wonderful promises of His Word.",
  },
  {
    icon: HeartPulse,
    label: "NEEDING PRAYER",
    text: "If you are going through suffering, please share your prayer request with us.",
  },
  {
    icon: Heart,
    label: "SHARING GOD'S LOVE",
    text: "If you have experienced God's love and blessings, we encourage you to share that love with others.",
  },
];

const appealPoints = [
  { icon: HeartPulse, text: "Let us pray for the sick and suffering." },
  { icon: Heart, text: "Let us encourage the broken-hearted." },
  { icon: HandHeart, text: "Let us support the helpless and needy." },
  { icon: Users, text: "Let us strengthen families through the Word of God." },
  { icon: BookOpen, text: "Let us proclaim the Gospel of Jesus Christ." },
  { icon: Cross, text: "Let us lead people towards repentance, faith and salvation." },
  {
    icon: Sparkles,
    text: "Let us glorify Almighty God through our words, actions and lives.",
  },
];

export default function FamilyInvitationSection() {
  return (
    <section className="family-invitation-section">
      <div className="family-invitation-container">

        {/* SECTION TITLE */}
        <div className="family-invitation-heading">
          <span className="family-invitation-eyebrow">
            <HeartHandshake size={16} />
            YOU ARE WELCOME HERE
          </span>

          <h2>A LOVING INVITATION TO BECOME PART OF GOD’S FAMILY</h2>

          <div className="family-invitation-divider">
            <span />
            <Heart size={17} />
            <span />
          </div>
        </div>

        {/* MAIN INVITATION BANNER */}
        <div className="family-invitation-banner">
          <div className="family-banner-icon">
            <HeartHandshake size={30} />
          </div>

          <div className="family-banner-content">
            <span>A MESSAGE FROM OUR MINISTRY</span>
            <h3>
              YOU ARE NOT JUST A VISITOR. YOU ARE A PRECIOUS PERSON CREATED
              AND LOVED BY GOD!
            </h3>
          </div>

          <div className="family-banner-decoration">
            <Heart size={65} />
          </div>
        </div>

        {/* INVITATION INTRODUCTION */}
        <div className="family-invitation-intro">
          <div className="family-intro-label">
            <span className="family-orange-line" />
            <span>DEAR BELOVED FRIEND</span>
          </div>

          <div className="family-intro-text">
            <p>
              We sincerely invite you to become part of INTERNATIONAL
              PRAYER LINE – GOD’S FAMILY.
            </p>

            <p>
              Let us establish a worldwide spiritual family where people
              pray for one another, encourage one another, love one another
              and help one another.
            </p>
          </div>
        </div>

        {/* INVITATION GROUPS */}
        <div className="family-invitation-middle">

          <div className="family-invitation-audience">
            <div className="family-subsection-heading">
              <span>01</span>
              <h3>EVERYONE HAS A PLACE IN THIS FAMILY</h3>
            </div>

            <div className="family-audience-grid">
              {invitationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="family-audience-item" key={item.label}>
                    <div className="family-audience-icon">
                      <Icon size={21} />
                    </div>

                    <div className="family-audience-copy">
                      <span>{item.label}</span>
                      <p>{item.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="family-participation">
              <div className="family-participation-icon">
                <Globe2 size={23} />
              </div>

              <div>
                <p>
                  We also welcome sincere prayer partners, volunteers,
                  Christian fellowships and well-wishers who desire to
                  participate in our ministry activities.
                </p>

                <p>
                  Your prayers, encouragement, participation and voluntary
                  support can help us reach more suffering individuals and
                  families.
                </p>
              </div>
            </div>
          </div>

          {/* HEARTFELT APPEAL */}
          <aside className="family-invitation-appeal">
            <div className="family-appeal-top">
              <div className="family-appeal-icon">
                <HeartHandshake size={25} />
              </div>

              <div>
                <span>OUR SHARED PURPOSE</span>
                <h3>OUR HEARTFELT APPEAL:</h3>
              </div>
            </div>

            <div className="family-appeal-list">
              {appealPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <div className="family-appeal-item" key={index}>
                    <span className="family-appeal-item-icon">
                      <Icon size={17} />
                    </span>

                    <p>{point.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="family-appeal-decoration">
              <Heart size={19} />
              <span>LOVE · CARE · PRAYER</span>
            </div>
          </aside>
        </div>

        {/* CLOSING MESSAGE */}
        <div className="family-invitation-closing">
          <div className="family-closing-icon">
            <Cross size={24} />
          </div>

          <p>
            Together, let us become instruments of God's love and compassion.
          </p>

          <span className="family-closing-divider" />

          <p className="family-closing-prayer">
            May our Lord Jesus Christ unite our hearts in His divine love,
            and may the Holy Spirit guide us in every step of this ministry.
          </p>

          <div className="family-closing-heart">
            <Heart size={22} />
          </div>
        </div>

      </div>
    </section>
  );
}


import {
  HeartHandshake,
  HeartPulse,
  Baby,
  GraduationCap,
  Heart,
  House,
  Brain,
  ShieldCheck,
  Flame,
  Wallet,
  Cross,
  Globe2,
  HandHeart,
  Stethoscope,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/components/HeartfeltMission.css";

const prayerGroups = [
  {
    icon: HeartPulse,
    title: "Sick and Suffering People",
    description:
      "Those experiencing various diseases, chronic illnesses, physical weaknesses and infirmities.",
  },
  {
    icon: Baby,
    title: "Childless Couples",
    description:
      "Families longing to conceive and receive the blessing of a child.",
  },
  {
    icon: GraduationCap,
    title: "Children and Young People",
    description:
      "Their health, education, wisdom, protection, obedience and bright future.",
  },
  {
    icon: Heart,
    title: "Husbands and Wives",
    description:
      "Their love, unity, understanding, faithfulness and peaceful married life.",
  },
  {
    icon: House,
    title: "Parents and Families",
    description:
      "Their health, happiness, spiritual growth and family relationships.",
  },
  {
    icon: Brain,
    title: "People Experiencing Mental Distress",
    description:
      "Those struggling with fear, anxiety, sorrow, emotional pain and discouragement.",
  },
  {
    icon: ShieldCheck,
    title: "People Seeking Deliverance",
    description:
      "Those desiring freedom from sinful habits, destructive practices and spiritual struggles.",
  },
  {
    icon: Flame,
    title: "People Seeking the Holy Spirit",
    description:
      "Those longing for spiritual renewal, anointing, biblical understanding and divine guidance.",
  },
  {
    icon: Wallet,
    title: "People Facing Financial Difficulties",
    description:
      "Those experiencing unemployment, debts, business difficulties and other financial challenges.",
  },
  {
    icon: ShieldCheck,
    title: "People Seeking Divine Protection",
    description:
      "Individuals and families praying for God's protection from dangers, harm and evil.",
  },
  {
    icon: Cross,
    title: "People Seeking Salvation",
    description:
      "Those desiring forgiveness of sins, repentance, a new life in Jesus Christ and eternal life.",
  },
  {
    icon: Globe2,
    title: "People Throughout the Nations",
    description:
      "Praying for peace, righteousness, unity, compassion and the well-being of humanity.",
  },
];

export default function HeartfeltMission() {
  return (
    <section className="heartfelt-mission-section">
      <div className="heartfelt-mission-container">

        <div className="mission-heading">
          <span className="mission-eyebrow">
            <HeartHandshake size={16} />
            OUR HEARTFELT MISSION
          </span>

          <h2>
            Praying for the People and
            <span> Families of the World</span>
          </h2>

          <p className="mission-intro">
            The name INTERNATIONAL PRAYER LINE – GOD'S FAMILY expresses
            our desire to bring people together through prayer, regardless
            of geographical boundaries.
          </p>

          <p className="mission-intro mission-intro-secondary">
            We believe that prayer is a precious privilege given to us by
            Almighty God. Through prayer, we can express our gratitude,
            confess our sins, seek forgiveness, ask for divine wisdom,
            intercede for others and surrender our lives to the will of God.
          </p>
        </div>

        <div className="mission-list-heading">
          <span className="mission-list-line" />
          <h3>Our Mission Is to Pray For</h3>
          <span className="mission-list-line" />
        </div>

        <div className="mission-prayer-grid">
          {prayerGroups.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="mission-prayer-card" key={item.title}>
                <div className="mission-card-top">
                  <span className="mission-card-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="mission-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mission-closing">
          <div className="mission-closing-icon">
            <HandHeart size={27} />
          </div>

          <div className="mission-closing-content">
            <h3>Every Individual and Family Matters</h3>

            <p>
              We desire to remember every individual and family in our
              prayers, encouraging them to trust God and remain steadfast
              in faith.
            </p>

            <p>
              Our prayer ministry also encourages people to seek appropriate
              medical treatment, mental-health care and other professional
              assistance whenever necessary. Prayer and responsible practical
              care can go together.
            </p>
          </div>

          <Link to="/contact" className="mission-contact-link">
            Share Your Prayer Request
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

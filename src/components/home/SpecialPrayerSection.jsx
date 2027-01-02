
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  Heart,
  Users,
  Globe2,
  ArrowRight,
  MessageCircleHeart,
  Sparkles,
  Cross,
  HandHeart,
} from "lucide-react";

import "../../styles/components/SpecialPrayerSection.css";

const videos = [
  { id: "NhsrKsPfTOM", number: "05" },
  { id: "tYH1_OD5VFw", number: "06" },
  { id: "94qjoIFPXTs", number: "07" },
  { id: "p0UO60KOF3Q", number: "08" },
];

const prayerHighlights = [
  {
    icon: Heart,
    title: "Personal Prayer",
    text: "Your individual needs and concerns matter to us.",
  },
  {
    icon: Users,
    title: "Family Prayer",
    text: "We believe in praying for the peace and well-being of families.",
  },
  {
    icon: Globe2,
    title: "Worldwide Prayer",
    text: "Together in faith, we pray for people and families across nations.",
  },
];

export default function SpecialPrayerSection() {
  return (
    <section className="special-prayer-section">
      <div className="special-prayer-container">
        {/* LEFT CONTENT */}
        <div className="special-prayer-content">
          <span className="special-prayer-eyebrow">
            <Sparkles size={15} />
            A SPECIAL PRAYER FOR YOU
          </span>

          <h2>
            A Special Prayer for You and Your{" "}
            <span>Family</span>
          </h2>

          <p className="special-prayer-intro">
            Every person and every family goes through different seasons of
            life. Whatever you may be facing today, you are not alone. We
            believe in the power of prayer and the unfailing love of Jesus
            Christ.
          </p>

          <p className="special-prayer-description">
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY warmly invites you to
            share your prayer requests with us. Our ministry will remember
            you and your family in prayer, seeking God's guidance, strength,
            comfort, peace and blessings.
          </p>

          <div className="special-prayer-highlights">
            {prayerHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div className="special-prayer-highlight" key={item.title}>
                  <div className="special-prayer-highlight-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="special-prayer-quote">
            <MessageCircleHeart size={23} />
            <p>
              Your prayer request is precious to us. Let us stand together
              in faith and prayer.
            </p>
          </div>

          <Link to="/prayer-request" className="special-prayer-button">
            Send Your Prayer Request
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* RIGHT VIDEO AREA */}
        <div className="special-prayer-videos">
          <div className="special-prayer-video-heading">
            <div>
              <span>WATCH & BE ENCOURAGED</span>
              <h3>Prayer & Ministry Videos</h3>
            </div>

            <div className="special-prayer-video-icon">
              <HeartHandshake size={23} />
            </div>
          </div>

          <div className="special-prayer-video-grid">
            {videos.map((video) => (
              <div className="special-prayer-video-card" key={video.id}>
                <div className="special-prayer-video-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={`Ministry Video ${video.number}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>

                <span className="special-prayer-video-number">
                  Watch & Be Blessed
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FULL-WIDTH HEART-TOUCHING PRAYER */}
      <div className="visitor-prayer-container">
        <div className="visitor-prayer-heading">
          <span className="visitor-prayer-eyebrow">
            <HandHeart size={16} />
            A PRAYER FROM OUR HEARTS
          </span>

          <h2>A HEART-TOUCHING PRAYER FOR EVERY VISITOR</h2>

          <div className="visitor-prayer-title">
            <Cross size={19} />
            <h3>A SPECIAL PRAYER FOR YOU AND YOUR FAMILY</h3>
          </div>
        </div>

        <div className="visitor-prayer-body">
          <p className="visitor-prayer-greeting">
            Our Loving Heavenly Father,
          </p>

          <p>
            We come before Your holy presence in the mighty, precious and
            wonderful name of our Lord and Saviour Jesus Christ.
          </p>

          <p>
            Heavenly Father, we thank You for the gift of life, for Your
            unfailing love, for Your abundant mercy and for Your everlasting
            faithfulness.
          </p>

          <p>
            Lord, we bring before You every precious individual and family
            visiting this website. You know every heart, every hidden tear,
            every unspoken prayer, every difficult circumstance and every
            burden that people are carrying.
          </p>

          <p>
            Father, there may be someone reading these words who is suffering
            silently. There may be someone lying on a sickbed, someone
            desperately waiting for the blessing of a child, someone
            experiencing difficulties in married life, someone struggling
            with financial problems, and someone who has almost lost hope.
          </p>

          <p>
            Loving Father, please look upon them with Your mercy and
            compassion.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember the sick and suffering!</strong> Grant
            them strength, comfort and healing according to Your divine will.
            Give wisdom and guidance to doctors, nurses and caregivers who
            are looking after them.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember the childless couples!</strong> Comfort
            their hearts, strengthen their marriage and guide them through
            every step of their journey. Bless them with Your grace and peace.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember the broken families!</strong> Remove
            hatred, bitterness, misunderstanding and unforgiveness. Teach
            husbands and wives to love one another, forgive one another and
            walk together in faithfulness.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember the children and young people!</strong>{" "}
            Protect them, guide their education, grant them wisdom and help
            them grow in obedience, righteousness and the fear of the Lord.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>
              O Lord, remember those experiencing mental and emotional
              distress!
            </strong>{" "}
            Comfort the grieving, strengthen the discouraged and guide those
            who are struggling with fear, anxiety, loneliness and sorrow.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember those seeking deliverance!</strong> Help
            them turn away from sin, reject evil practices and walk in the
            freedom and truth of Jesus Christ.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember those longing for the Holy Spirit!</strong>{" "}
            Fill their hearts with spiritual understanding, wisdom, love,
            faith and obedience to Your Word.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember those facing financial difficulties!</strong>{" "}
            Grant them wisdom, suitable opportunities, strength to work and
            Your provision for their genuine needs.
          </p>

          <p className="visitor-prayer-emphasis">
            <strong>O Lord, remember every family throughout the world!</strong>{" "}
            Establish love, peace, unity, forgiveness and mutual understanding
            in their homes.
          </p>

          <p>
            Father, we also pray for people who are lonely, poor, neglected,
            rejected, helpless and suffering. Raise up compassionate people
            who will care for them, encourage them and extend practical help.
          </p>

          <div className="visitor-prayer-amen">
            <HeartHandshake size={25} />
            <strong>AMEN AND AMEN!</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

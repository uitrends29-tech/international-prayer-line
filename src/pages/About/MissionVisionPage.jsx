
import { useState } from "react";
import {
  BookOpen,
  Cross,
  Globe2,
  HeartHandshake,
  MessageCircle,
  Phone,
  Send,
  Users,
  Target,
  Eye,
  Compass,
  HandHeart,
  Sparkles,
  MonitorPlay,
  Church,
  Heart,
  BookText,
  ArrowRight,
  Sprout,
} from "lucide-react";

import "../../styles/pages/about/MissionVisionPage.css";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "3ZUNXpuJt-w",
  "eHKB7wBGqGQ",
  "BwoM784dxN4",
  "MnKqaflIgzw",
];

const secondVideos = [
  "vV_owpmqvuY",
  "GF2kSBNGAu0",
  "q2ybaCybVeE",
  "oT2H-zuPRT4",
];

const visionPoints = [
  {
    icon: Globe2,
    text: "The Gospel of Jesus Christ proclaimed among all nations.",
  },
  {
    icon: Heart,
    text: "People turning to God through repentance and faith.",
  },
  {
    icon: Users,
    text: "Families strengthened through prayer and biblical values.",
  },
  {
    icon: BookOpen,
    text: "New believers growing in the knowledge of God's Word.",
  },
  {
    icon: HeartHandshake,
    text: "Christians united in love, prayer and fellowship.",
  },
  {
    icon: HandHeart,
    text: "The suffering, poor and neglected treated with dignity and compassion.",
  },
  {
    icon: Cross,
    text: "More believers becoming faithful witnesses of Jesus Christ.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Genesis 12:3",
    verse:
      "And I will bless them that bless thee, and curse him that curseth thee: and in thee shall all families of the earth be blessed.",
  },
  {
    reference: "1 Chronicles 16:24",
    verse:
      "Declare his glory among the heathen; his marvellous works among all nations.",
  },
  {
    reference: "Psalm 33:11",
    verse:
      "The counsel of the LORD standeth for ever, the thoughts of his heart to all generations.",
  },
  {
    reference: "Psalm 67:2",
    verse:
      "That thy way may be known upon earth, thy saving health among all nations.",
  },
  {
    reference: "Psalm 96:3",
    verse:
      "Declare his glory among the heathen, his wonders among all people.",
  },
  {
    reference: "Proverbs 19:21",
    verse:
      "There are many devices in a man's heart; nevertheless the counsel of the LORD, that shall stand.",
  },
  {
    reference: "Isaiah 42:6",
    verse:
      "I the LORD have called thee in righteousness, and will hold thine hand, and will keep thee, and give thee for a covenant of the people, for a light of the Gentiles;",
  },
  {
    reference: "Isaiah 49:6",
    verse:
      "And he said, It is a light thing that thou shouldest be my servant to raise up the tribes of Jacob, and to restore the preserved of Israel: I will also give thee for a light to the Gentiles, that thou mayest be my salvation unto the end of the earth.",
  },
  {
    reference: "Jeremiah 29:11",
    verse:
      "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
  },
  {
    reference: "Habakkuk 2:14",
    verse:
      "For the earth shall be filled with the knowledge of the glory of the LORD, as the waters cover the sea.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 5:16",
    verse:
      "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Matthew 6:10",
    verse:
      "Thy kingdom come. Thy will be done in earth, as it is in heaven.",
  },
  {
    reference: "Matthew 9:38",
    verse:
      "Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
  },
  {
    reference: "Matthew 28:19",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:",
  },
  {
    reference: "Mark 16:15",
    verse:
      "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "Luke 4:18",
    verse:
      "The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised,",
  },
  {
    reference: "John 20:21",
    verse:
      "Then said Jesus to them again, Peace be unto you: as my Father hath sent me, even so send I you.",
  },
  {
    reference: "Acts 1:8",
    verse:
      "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "Ephesians 4:4",
    verse:
      "There is one body, and one Spirit, even as ye are called in one hope of your calling;",
  },
  {
    reference: "Philippians 2:2",
    verse:
      "Fulfil ye my joy, that ye be likeminded, having the same love, being of one accord, of one mind.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mv-section-heading">
      {eyebrow && <span className="mv-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="mv-heading-line" />
    </div>
  );
}

function PrayerContactGroup({ title, icon: Icon = Phone }) {
  return (
    <article className="mv-contact-card">
      <div className="mv-contact-heading">
        <span className="mv-contact-icon">
          <Icon size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <span className="mv-contact-label">WhatsApp No.</span>

      <div className="mv-number-list">
        {phoneNumbers.map((number, index) => {
          const formattedNumber = number.replace(
            /^(\+91)(\d{5})(\d{5})$/,
            "$1 $2 $3"
          );

          return (
            <div className="mv-number-card" key={number}>
              <div className="mv-number-details">
                <span className="mv-number-label">
                  PRAYER SUPPORT {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{formattedNumber}</h4>
              </div>

              <div className="mv-number-actions">
                <a
                  href={`tel:${number}`}
                  className="mv-call-button"
                  aria-label={`Call ${formattedNumber}`}
                >
                  <Phone size={15} />
                  Call
                </a>

                <a
                  href={`https://wa.me/${number.replace("+", "")}?text=${encodeURIComponent(
                    "Hello, I would like to request prayer and spiritual support."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mv-whatsapp-button"
                  aria-label={`WhatsApp ${formattedNumber}`}
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mv-contact-note">
        <HeartHandshake size={18} />
        <span>
          Whatever your situation, you are welcome to reach out to us.
        </span>
      </div>
    </article>
  );
}

function VideoGallery({ videos, title, subtitle }) {
  return (
    <div className="mv-video-panel">
      <div className="mv-video-heading">
        <span className="mv-video-icon">
          <MonitorPlay size={22} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="mv-video-grid">
        {videos.map((video, index) => (
          <div className="mv-video-card" key={video}>
            <div className="mv-video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${video}`}
                title={`${title} ${index + 1}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BibleVerseSection() {
  const [activeTestament, setActiveTestament] = useState("oldTestament");

  const verses =
    activeTestament === "oldTestament"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <section className="mv-bible-section">
      <SectionHeading
        eyebrow="GOD'S WORD FOR OUR PURPOSE"
        title="20 Important Bible Verses"
        description="Mission and Vision"
      />

      <div className="mv-bible-tabs">
        <button
          type="button"
          className={activeTestament === "oldTestament" ? "active" : ""}
          onClick={() => setActiveTestament("oldTestament")}
        >
          Old Testament
          <span>10 KJV Verses</span>
        </button>

        <button
          type="button"
          className={activeTestament === "newTestament" ? "active" : ""}
          onClick={() => setActiveTestament("newTestament")}
        >
          New Testament
          <span>10 KJV Verses</span>
        </button>
      </div>

      <div className="mv-verses-grid">
        {verses.map((item, index) => (
          <article className="mv-verse-card" key={item.reference}>
            <span className="mv-verse-number">
              {activeTestament === "oldTestament" ? index + 1 : index + 11}
            </span>
            <div>
              <h3>{item.reference}</h3>
              <p>“{item.verse}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function MissionVisionPage() {
  return (
    <main className="mv-page">
      {/* HERO */}
      <section className="mv-hero">
        <div className="mv-hero-decoration mv-hero-decoration-one" />
        <div className="mv-hero-decoration mv-hero-decoration-two" />

        <div className="mv-container mv-hero-content">
          <div className="mv-hero-icon">
            <Cross size={29} />
          </div>

          <span className="mv-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h1>Mission and Vision</h1>

          <p>
            Reaching People with the Gospel and Building a World Filled with
            Faith, Love, Prayer and Compassion.
          </p>

          <div className="mv-hero-bottom">
            <span><Eye size={16} /> Our Vision</span>
            <span><Target size={16} /> Our Mission</span>
          </div>
        </div>
      </section>

      <div className="mv-container">
        {/* INTRODUCTION */}
        <section className="mv-intro-section">
          <div className="mv-intro-side">
            <div className="mv-intro-symbol">
              <Compass size={34} />
            </div>
            <span>OUR DIVINE PURPOSE</span>
            <h3>Guided by His Word. United in His Love.</h3>
            <div className="mv-intro-decoration">
              <Cross size={23} />
              <span />
              <Sparkles size={19} />
            </div>
          </div>

          <div className="mv-intro-content">
            <span className="mv-eyebrow">OUR FOUNDATION</span>
            <h2>OUR MISSION AND VISION</h2>

            <p>
              The mission and vision of{" "}
              <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong> are
              rooted in the teachings, commandments and Great Commission of
              our Lord Jesus Christ.
            </p>

            <p>
              We believe that God has called His people to proclaim the Gospel,
              make disciples, love one another and serve those who are
              suffering. Our desire is to reach individuals and families with
              the message of salvation and encourage them to build their lives
              upon the Word of God.
            </p>
          </div>
        </section>

        {/* PRAYER CONTACTS */}
<section className="mv-prayer-contact-section" id="mv-contact">
  <div className="mv-prayer-contact-heading">
    <span className="mv-eyebrow">WE ARE HERE FOR YOU</span>

    <h2>Need Prayer or Spiritual Support?</h2>

    <p>
      Reach out to our prayer team. We welcome your prayer requests
      and would be glad to stand with you in prayer.
    </p>
  </div>

  <div className="mv-contact-groups">
    <PrayerContactGroup
      title="ONLINE PRAYER HELP PHONE NUMBER"
      icon={Phone}
    />

    <PrayerContactGroup
      title="MIRACLE PRAYER CONTACT NUMBER"
      icon={Sparkles}
    />
  </div>
</section>

        {/* VISION WITH FIRST VIDEO GALLERY */}
        <section className="mv-feature-row">
          <div className="mv-feature-video">
            <VideoGallery
              videos={firstVideos}
              title="Mission and Vision Videos"
              subtitle="Watch and share messages of faith and purpose."
            />
          </div>

          <div className="mv-feature-content">
            <div className="mv-feature-icon">
              <Eye size={27} />
            </div>

            <span className="mv-eyebrow">OUR FUTURE AND HOPE</span>
            <h2>OUR VISION</h2>

            <p>
              Our vision is to reach people and families throughout the world
              with the love, truth and saving grace of Jesus Christ. We desire
              to see individuals come to know the Lord, families grow in love
              and unity, believers become strong in faith, and communities
              experience the transforming influence of Christian love and
              compassion.
            </p>

            <h3 className="mv-vision-list-heading">We long to see:</h3>

            <div className="mv-vision-list">
              {visionPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <div className="mv-vision-item" key={point.text}>
                    <span className="mv-vision-item-icon">
                      <Icon size={17} />
                    </span>
                    <span className="mv-vision-item-number">
                      {index + 1}.
                    </span>
                    <p>{point.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MISSION WITH SECOND VIDEO GALLERY */}
        <section className="mv-feature-row mv-feature-row-reverse">
          <div className="mv-feature-video">
            <VideoGallery
              videos={secondVideos}
              title="More Mission and Vision Videos"
              subtitle="More messages, teachings and encouragement."
            />
          </div>

          <div className="mv-feature-content">
            <div className="mv-feature-icon">
              <Target size={27} />
            </div>

            <span className="mv-eyebrow">OUR CALLING AND SERVICE</span>
            <h2>OUR MISSION</h2>

            <p>
              Our mission is to fulfil the calling of Christ by sharing the
              Gospel, praying for people, teaching the Holy Bible, encouraging
              spiritual growth and extending Christian love through practical
              service.
            </p>

            <p>
              We seek to carry out this mission through evangelism, soul
              winning, prayer support, counselling, online meetings, Bible
              study, discipleship and compassion activities.
            </p>

            <p>
              We understand that the work of ministry must be carried out with
              humility, honesty, love and faithfulness to Scripture. We do not
              seek our own glory; our desire is that the name of Jesus Christ
              may be honoured through our service.
            </p>

            <div className="mv-feature-decoration">
              <Cross size={20} />
              <span />
              <Sparkles size={18} />
            </div>
          </div>
        </section>

        {/* INVITATION */}
        <section className="mv-invitation-section">
          <div className="mv-invitation-icon">
            <Send size={27} />
          </div>

          <div className="mv-invitation-content">
            <span className="mv-eyebrow">STAND WITH US</span>
            <h2>JOIN US IN THIS DIVINE PURPOSE</h2>

            <p>
              Dear brothers and sisters in Christ, we invite you to stand with
              us in prayer and participate in suitable ministry activities.
              You can help by praying for people, sharing the Gospel,
              encouraging new believers and extending kindness to those in
              need.
            </p>

            <p>
              May the Lord unite our hearts in His love and help us become
              faithful servants for His glory.
            </p>

            <div className="mv-invitation-highlight">
              <HeartHandshake size={23} />
              <strong>
                Together in prayer, faith, love and service for the glory of
                Jesus Christ.
              </strong>
            </div>
          </div>
        </section>

        {/* BIBLE VERSES */}
        <BibleVerseSection />


        {/* FINAL CONTACT STRIP */}
        <section className="mv-final-contact">
          <div className="mv-final-contact-icon">
            <Users size={27} />
          </div>

          <div className="mv-final-contact-text">
            <h2>Let Us Stand Together in Faith and Prayer</h2>
            <p>
              You are welcome to contact us for prayer and encouragement.
            </p>
          </div>

         <a
  href="#mv-contact"
  onClick={(event) => {
    event.preventDefault();
    document
      .getElementById("mv-contact")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }}
>
  Contact Us <ArrowRight size={17} />
</a>
        </section>
      </div>
    </main>
  );
}

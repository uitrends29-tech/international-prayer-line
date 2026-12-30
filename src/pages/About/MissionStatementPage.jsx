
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
  Compass,
  HandHeart,
  Sparkles,
  MonitorPlay,
  Heart,
  ShieldCheck,
  Sprout,
  BookText,
  Star,
  ArrowRight,
  Church,
} from "lucide-react";

import "../../styles/pages/about/MissionStatementPage.css";

const phoneNumbers = [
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

const firstVideos = [
  "qbnJvE4RklM",
  "iUf4J9Sg128",
  "NIx9QyYxBtY",
  "gBc1k_hpdRc",
];

const secondVideos = [
  "utUdaeiDZtA",
  "TzJaxbGoL2U",
  "Dbit4xMerz4",
  "n0QQBZ4qnbY",
];

const missionPoints = [
  {
    icon: Globe2,
    text: "Share the Gospel of Jesus Christ with people of every background.",
  },
  {
    icon: Heart,
    text: "Encourage repentance, forgiveness and faith in Jesus Christ.",
  },
  {
    icon: HandHeart,
    text: "Pray for individuals and families facing difficulties.",
  },
  {
    icon: BookOpen,
    text: "Provide biblical encouragement and spiritual guidance.",
  },
  {
    icon: BookText,
    text: "Encourage believers to read the Bible and grow in faith.",
  },
  {
    icon: Users,
    text: "Support new believers through fellowship and follow-up.",
  },
  {
    icon: HeartHandshake,
    text: "Encourage Christian love, forgiveness and unity in families.",
  },
  {
    icon: MessageCircle,
    text: "Reach people through online prayer and Gospel communication.",
  },
  {
    icon: Sprout,
    text: "Extend kindness and appropriate assistance to the poor and suffering.",
  },
  {
    icon: Cross,
    text: "Encourage every believer to become a faithful witness of Christ.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Deuteronomy 10:12",
    verse:
      "And now, Israel, what doth the LORD thy God require of thee, but to fear the LORD thy God, to walk in all his ways, and to love him, and to serve the LORD thy God with all thy heart and with all thy soul,",
  },
  {
    reference: "1 Chronicles 16:23",
    verse:
      "Sing unto the LORD, all the earth; shew forth from day to day his salvation.",
  },
  {
    reference: "Psalm 40:10",
    verse:
      "I have not hid thy righteousness within my heart; I have declared thy faithfulness and thy salvation: I have not concealed thy lovingkindness and thy truth from the great congregation.",
  },
  {
    reference: "Psalm 71:15",
    verse:
      "My mouth shall shew forth thy righteousness and thy salvation all the day; for I know not the numbers thereof.",
  },
  {
    reference: "Psalm 96:2",
    verse:
      "Sing unto the LORD, bless his name; shew forth his salvation from day to day.",
  },
  {
    reference: "Psalm 100:2",
    verse:
      "Serve the LORD with gladness: come before his presence with singing.",
  },
  {
    reference: "Isaiah 6:8",
    verse:
      "Also I heard the voice of the Lord, saying, Whom shall I send, and who will go for us? Then said I, Here am I; send me.",
  },
  {
    reference: "Isaiah 61:1",
    verse:
      "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;",
  },
  {
    reference: "Micah 6:8",
    verse:
      "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
  },
  {
    reference: "Zechariah 7:9",
    verse:
      "Thus speaketh the LORD of hosts, saying, Execute true judgment, and shew mercy and compassions every man to his brother:",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 22:37",
    verse:
      "Jesus said unto him, Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind.",
  },
  {
    reference: "Matthew 28:19–20",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Mark 12:31",
    verse:
      "And the second is like, namely this, Thou shalt love thy neighbour as thyself. There is none other commandment greater than these.",
  },
  {
    reference: "Luke 4:18",
    verse:
      "The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised,",
  },
  {
    reference: "John 13:35",
    verse:
      "By this shall all men know that ye are my disciples, if ye have love one to another.",
  },
  {
    reference: "Acts 20:24",
    verse:
      "But none of these things move me, neither count I my life dear unto myself, so that I might finish my course with joy, and the ministry, which I have received of the Lord Jesus, to testify the gospel of the grace of God.",
  },
  {
    reference: "Romans 1:16",
    verse:
      "For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth; to the Jew first, and also to the Greek.",
  },
  {
    reference: "1 Corinthians 10:31",
    verse:
      "Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God.",
  },
  {
    reference: "2 Corinthians 5:20",
    verse:
      "Now then we are ambassadors for Christ, as though God did beseech you by us: we pray you in Christ's stead, be ye reconciled to God.",
  },
  {
    reference: "Colossians 3:23",
    verse:
      "And whatsoever ye do, do it heartily, as to the Lord, and not unto men;",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="ms-section-heading">
      {eyebrow && <span className="ms-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="ms-heading-line" />
    </div>
  );
}

function PrayerContactGroup({ title, icon: Icon = Phone }) {
  return (
    <article className="ms-contact-card">
      <div className="ms-contact-heading">
        <span className="ms-contact-icon">
          <Icon size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <span className="ms-contact-label">WhatsApp No.</span>

      <div className="ms-number-list">
        {phoneNumbers.map((contact, index) => (
          <div className="ms-number-card" key={contact.tel}>
            <div className="ms-number-details">
              <span className="ms-number-label">
                PRAYER SUPPORT {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{contact.number}</h4>
            </div>

            <div className="ms-number-actions">
              <a
                href={`tel:${contact.tel}`}
                className="ms-call-button"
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
                className="ms-whatsapp-button"
                aria-label={`WhatsApp ${contact.number}`}
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="ms-contact-note">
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
    <div className="ms-video-panel">
      <div className="ms-video-heading">
        <span className="ms-video-icon">
          <MonitorPlay size={22} />
        </span>

        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="ms-video-grid">
        {videos.map((video, index) => (
          <div className="ms-video-card" key={video}>
            <div className="ms-video-frame">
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
    <section className="ms-bible-section">
      <SectionHeading
        eyebrow="GOD'S WORD FOR OUR CALLING"
        title="20 Important Bible Verses"
        description="Mission Statement"
      />

      <div className="ms-bible-tabs">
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

      <div className="ms-verses-grid">
        {verses.map((item, index) => (
          <article className="ms-verse-card" key={item.reference}>
            <span className="ms-verse-number">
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

export default function MissionStatementPage() {
  return (
    <main className="ms-page">
      {/* HERO */}
      <section className="ms-hero">
        <div className="ms-hero-decoration ms-hero-decoration-one" />
        <div className="ms-hero-decoration ms-hero-decoration-two" />

        <div className="ms-container ms-hero-content">
          <div className="ms-hero-icon">
            <Cross size={29} />
          </div>

          <span className="ms-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h1>Mission Statement</h1>

          <p>
            To Proclaim Christ, Share His Love, Serve His People and Lead Souls
            Towards Eternal Salvation.
          </p>

          <div className="ms-hero-bottom">
            <span><Cross size={16} /> Proclaim Christ</span>
            <span><HeartHandshake size={16} /> Share His Love</span>
            <span><HandHeart size={16} /> Serve His People</span>
          </div>
        </div>
      </section>

      <div className="ms-container">
        {/* INTRODUCTION */}
        <section className="ms-intro-section">
          <div className="ms-intro-side">
            <div className="ms-intro-symbol">
              <Compass size={34} />
            </div>

            <span>OUR DIVINE CALLING</span>

            <h3>Proclaiming Christ. Serving with Love.</h3>

            <div className="ms-intro-decoration">
              <Cross size={23} />
              <span />
              <Sparkles size={19} />
            </div>
          </div>

          <div className="ms-intro-content">
            <span className="ms-eyebrow">OUR FOUNDATION</span>

            <h2>OUR MISSION STATEMENT</h2>

            <p>
              The mission of{" "}
              <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong> is to
              proclaim the Gospel of Jesus Christ to people and families
              throughout the world, encourage them to receive salvation
              through faith in Him, and strengthen their spiritual lives
              through the teaching of the Holy Bible.
            </p>

            <p>
              We are committed to sharing God's love through prayer,
              evangelism, spiritual encouragement, biblical counselling,
              fellowship and compassionate service.
            </p>
          </div>
        </section>

        {/* OUR MISSION POINTS */}
        <section className="ms-mission-points-section">
          <SectionHeading
            eyebrow="OUR COMMITMENT"
            title="Our Mission Is To"
            description="Serving people and sharing the love of Jesus Christ."
          />

          <div className="ms-mission-points-grid">
            {missionPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <article className="ms-mission-point-card" key={point.text}>
                  <span className="ms-point-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="ms-point-icon">
                    <Icon size={22} />
                  </span>

                  <p>{point.text}</p>

                  <span className="ms-point-bottom-line" />
                </article>
              );
            })}
          </div>
        </section>

        {/* FIRST VIDEO GALLERY */}
        <section className="ms-feature-row">
          <div className="ms-feature-video">
            <VideoGallery
              videos={firstVideos}
              title="Mission Statement Videos"
              subtitle="Messages of faith, salvation and Christian service."
            />
          </div>

          <div className="ms-feature-content">
            <div className="ms-feature-icon">
              <MonitorPlay size={27} />
            </div>

            <span className="ms-eyebrow">SHARING THE GOSPEL</span>

            <h2>Proclaiming the Good News</h2>

            <p>
              Our mission is to proclaim the Gospel of Jesus Christ, encourage
              people to receive salvation through faith in Him, and strengthen
              their spiritual lives through the teaching of the Holy Bible.
            </p>

            <div className="ms-feature-highlight">
              <BookOpen size={22} />
              <strong>
                Sharing God's love through prayer, evangelism and compassionate
                service.
              </strong>
            </div>
          </div>
        </section>

        {/* COMMITMENT */}
        <section className="ms-commitment-section">
          <div className="ms-commitment-icon">
            <ShieldCheck size={28} />
          </div>

          <div className="ms-commitment-content">
            <span className="ms-eyebrow">OUR HEART FOR MINISTRY</span>

            <h2>Serving with Integrity, Humility and Love</h2>

            <p>
              We believe that Christian ministry must be guided by the truth
              of Scripture, the example of Jesus Christ and the leading of the
              Holy Spirit. We desire to serve with integrity, humility,
              compassion and love.
            </p>

            <p>
              Our mission is not to bring honour to ourselves but to glorify
              God through every prayer offered, every person encouraged, every
              Gospel message shared and every act of kindness performed in the
              name of Jesus Christ.
            </p>

            <div className="ms-commitment-decoration">
              <Cross size={20} />
              <span />
              <Sparkles size={18} />
            </div>
          </div>
        </section>

        {/* SECOND VIDEO GALLERY */}
        <section className="ms-feature-row ms-feature-row-reverse">
          <div className="ms-feature-video">
            <VideoGallery
              videos={secondVideos}
              title="More Mission Statement Videos"
              subtitle="More teachings and encouragement in Christ."
            />
          </div>

          <div className="ms-feature-content">
            <div className="ms-feature-icon">
              <HeartHandshake size={27} />
            </div>

            <span className="ms-eyebrow">FAITH IN ACTION</span>

            <h2>Serving People with God's Love</h2>

            <p>
              We are committed to sharing God's love through prayer,
              evangelism, spiritual encouragement, biblical counselling,
              fellowship and compassionate service.
            </p>

            <div className="ms-service-tags">
              <span><Phone size={14} /> Prayer</span>
              <span><Globe2 size={14} /> Evangelism</span>
              <span><Users size={14} /> Fellowship</span>
              <span><HandHeart size={14} /> Compassion</span>
            </div>
          </div>
        </section>

        {/* OUR REQUEST TO YOU */}
        <section className="ms-request-section">
          <div className="ms-request-icon">
            <Send size={27} />
          </div>

          <div className="ms-request-content">
            <span className="ms-eyebrow">STAND WITH US</span>

            <h2>OUR REQUEST TO YOU</h2>

            <p>
              Dear friend, please remember this mission in your prayers. Ask
              God to give us wisdom, faithfulness and opportunities to serve.
              If you desire to participate in evangelism, prayer, fellowship
              or compassionate service, we warmly welcome your interest.
            </p>

            <p>
              Together, let us proclaim Christ, encourage one another and
              serve people with the love of God.
            </p>

            <div className="ms-request-highlight">
              <HeartHandshake size={23} />
              <strong>
                Together in prayer, faith, love and service for the glory of
                Jesus Christ.
              </strong>
            </div>
          </div>
        </section>

        {/* PRAYER CONTACTS */}
        <section className="ms-prayer-contact-section" id="ms-contact">
          <div className="ms-prayer-contact-heading">
            <span className="ms-eyebrow">WE ARE HERE FOR YOU</span>

            <h2>Need Prayer or Spiritual Support?</h2>

            <p>
              Reach out to our prayer team. We welcome your prayer requests
              and would be glad to stand with you in prayer.
            </p>
          </div>

          <div className="ms-contact-groups">
            <PrayerContactGroup
              title="HEALING PRAYER CONTACT NUMBER"
              icon={HeartHandshake}
            />

            <PrayerContactGroup
              title="WHATSAPP NUMBER FOR PRAYER"
              icon={MessageCircle}
            />
          </div>
        </section>

        {/* BIBLE VERSES */}
        <BibleVerseSection />

        {/* FINAL CONTACT */}
        <section className="ms-final-contact">
          <div className="ms-final-contact-icon">
            <Users size={27} />
          </div>

          <div className="ms-final-contact-text">
            <h2>Let Us Stand Together in Faith and Prayer</h2>
            <p>
              You are welcome to contact us for prayer and encouragement.
            </p>
          </div>

          <a
            href="#ms-contact"
            onClick={(event) => {
              event.preventDefault();
              document
                .getElementById("ms-contact")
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

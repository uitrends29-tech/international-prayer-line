
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Cross,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  Send,
  Users,
  Target,
  Globe2,
  HandHeart,
  ShieldCheck,
  Sparkles,
  MonitorPlay,
  Church,
  BookText,
  Compass,
  Star,
  Flame,
  HelpingHand,
  GraduationCap,
  HeartPulse,
  Sprout,
} from "lucide-react";

import "../../styles/pages/about/OurGoalPage.css";

const phoneNumbers = [
  { number: "+91 87540 54789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+91 96774 86631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+91 81240 13328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+91 87546 85724", tel: "+918754685724", whatsapp: "918754685724" },
];

const firstVideos = [
  "PQjKpwVLUOw",
  "MvceKo0jlUc",
  "axL7kEJ_wEo",
  "axL7kEJ_wEo",
];

const secondVideos = [
  "CachAjZyT9Y",
  "yYSNu66VuEc",
  "O7_XmPaqF3k",
  "NsWsDQRFwYs",
];

const spiritualGoals = [
  {
    icon: Cross,
    title: "To Proclaim the Gospel",
    text: "To share the message of Jesus Christ and His saving grace with people everywhere.",
  },
  {
    icon: Heart,
    title: "To Win Souls for Christ",
    text: "To encourage people to repent, believe in Jesus and receive eternal life.",
  },
  {
    icon: MessageCircle,
    title: "To Strengthen Prayer Lives",
    text: "To encourage individuals and families to develop a sincere and consistent life of prayer.",
  },
  {
    icon: BookOpen,
    title: "To Promote Bible Knowledge",
    text: "To help people read, understand and follow the teachings of the Holy Bible.",
  },
  {
    icon: Sprout,
    title: "To Encourage Spiritual Growth",
    text: "To guide believers towards maturity in faith, love and obedience.",
  },
  {
    icon: Users,
    title: "To Strengthen Families",
    text: "To encourage love, forgiveness, unity and peace among family members.",
  },
  {
    icon: HandHeart,
    title: "To Support New Believers",
    text: "To encourage follow-up, Bible study, fellowship and discipleship.",
  },
  {
    icon: Globe2,
    title: "To Reach More Communities",
    text: "To share the Gospel through village outreach, literature and digital communication.",
  },
];

const compassionGoals = [
  {
    icon: HeartPulse,
    text: "Encourage the sick and suffering through prayer and compassionate care.",
  },
  {
    icon: HandHeart,
    text: "Extend appropriate help to needy and disadvantaged families.",
  },
  {
    icon: GraduationCap,
    text: "Support vulnerable children through suitable educational and spiritual activities.",
  },
  {
    icon: Users,
    text: "Remember widows, orphans and people who feel forgotten.",
  },
  {
    icon: Heart,
    text: "Encourage kindness, dignity and respect for every person.",
  },
  {
    icon: HelpingHand,
    text: "Motivate believers to serve others with sincerity and humility.",
  },
];

const oldTestamentVerses = [
  {
    reference: "1 Chronicles 16:29",
    verse: "Give unto the LORD the glory due unto his name: bring an offering, and come before him: worship the LORD in the beauty of holiness.",
  },
  {
    reference: "Psalm 37:5",
    verse: "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
  },
  {
    reference: "Psalm 90:17",
    verse: "And let the beauty of the LORD our God be upon us: and establish thou the work of our hands upon us; yea, the work of our hands establish thou it.",
  },
  {
    reference: "Psalm 100:2",
    verse: "Serve the LORD with gladness: come before his presence with singing.",
  },
  {
    reference: "Psalm 119:2",
    verse: "Blessed are they that keep his testimonies, and that seek him with the whole heart.",
  },
  {
    reference: "Proverbs 16:3",
    verse: "Commit thy works unto the LORD, and thy thoughts shall be established.",
  },
  {
    reference: "Proverbs 19:17",
    verse: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Ecclesiastes 12:13",
    verse: "Let us hear the conclusion of the whole matter: Fear God, and keep his commandments: for this is the whole duty of man.",
  },
  {
    reference: "Isaiah 58:10",
    verse: "And if thou draw out thy soul to the hungry, and satisfy the afflicted soul; then shall thy light rise in obscurity, and thy darkness be as the noonday:",
  },
  {
    reference: "Micah 6:8",
    verse: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 5:16",
    verse: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Matthew 6:33",
    verse: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
  },
  {
    reference: "Matthew 22:39",
    verse: "And the second is like unto it, Thou shalt love thy neighbour as thyself.",
  },
  {
    reference: "Matthew 28:19",
    verse: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:",
  },
  {
    reference: "Mark 10:45",
    verse: "For even the Son of man came not to be ministered unto, but to minister, and to give his life a ransom for many.",
  },
  {
    reference: "Luke 6:31",
    verse: "And as ye would that men should do to you, do ye also to them likewise.",
  },
  {
    reference: "John 15:8",
    verse: "Herein is my Father glorified, that ye bear much fruit; so shall ye be my disciples.",
  },
  {
    reference: "Galatians 6:9",
    verse: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
  },
  {
    reference: "Ephesians 2:10",
    verse: "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
  },
  {
    reference: "Colossians 3:17",
    verse: "And whatsoever ye do in word or deed, do all in the name of the Lord Jesus, giving thanks to God and the Father by him.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="og-section-heading">
      <span className="og-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="og-heading-line" />
    </div>
  );
}

function PrayerContactGroup({ title, icon: Icon }) {
  return (
    <article className="og-contact-card">
      <div className="og-contact-heading">
        <span className="og-contact-icon"><Icon size={21} /></span>
        <h3>{title}</h3>
      </div>

      <span className="og-contact-label">WhatsApp No.</span>

      <div className="og-number-list">
        {phoneNumbers.map((contact, index) => (
          <div className="og-number-card" key={contact.tel}>
            <div>
              <span className="og-number-label">
                PRAYER SUPPORT {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{contact.number}</h4>
            </div>

            <div className="og-number-actions">
              <a href={`tel:${contact.tel}`} className="og-call-button">
                <Phone size={14} /> Call
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                  "Hello, I would like to contact you for prayer."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="og-whatsapp-button"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="og-contact-note">
        <HeartHandshake size={18} />
        <span>Whatever your situation, you are welcome to reach out to us.</span>
      </div>
    </article>
  );
}

function VideoGallery({ videos, title, subtitle }) {
  return (
    <div className="og-video-panel">
      <div className="og-video-heading">
        <span className="og-video-icon"><MonitorPlay size={22} /></span>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="og-video-grid">
        {videos.map((video, index) => (
          <div className="og-video-card" key={`${video}-${index}`}>
            <div className="og-video-frame">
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
    <section className="og-bible-section">
      <SectionHeading
        eyebrow="GUIDED BY SCRIPTURE"
        title="20 Important Bible Verses"
        description="Our Goal"
      />

      <div className="og-bible-tabs">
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

      <div className="og-verses-grid">
        {verses.map((item, index) => (
          <article className="og-verse-card" key={item.reference}>
            <span className="og-verse-number">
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

export default function OurGoalPage() {
  return (
    <main className="og-page">
      {/* HERO */}
      <section className="og-hero">
        <div className="og-hero-decoration og-hero-decoration-one" />
        <div className="og-hero-decoration og-hero-decoration-two" />

        <div className="og-container og-hero-content">
          <div className="og-hero-icon"><Target size={30} /></div>
          <span className="og-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>
          <h1>Our Goal</h1>
          <p>
            To Glorify God, Reach Souls, Strengthen Families and Serve Humanity
            Through the Love of Christ.
          </p>

          <div className="og-hero-bottom">
            <span><Cross size={16} /> Proclaim Christ</span>
            <span><Heart size={16} /> Love and Compassion</span>
            <span><Users size={16} /> Serve Humanity</span>
          </div>
        </div>
      </section>

      <div className="og-container">
        {/* OUR GOAL */}
        <section className="og-intro-section">
          <div className="og-intro-side">
            <div className="og-intro-symbol"><Target size={34} /></div>
            <span>OUR PURPOSE</span>
            <h3>One Heart, One Faith and One Purpose</h3>
            <div className="og-intro-decoration">
              <Cross size={22} /><span /><Sparkles size={19} />
            </div>
          </div>

          <div className="og-intro-content">
            <span className="og-eyebrow">OUR GOAL</span>
            <h2>Glorifying God Through Christ-Centred Service</h2>

            <p>
              The primary goal of <strong>INTERNATIONAL PRAYER LINE – GOD’S
              FAMILY</strong> is to glorify Almighty God by proclaiming the
              Gospel of Jesus Christ and serving people through prayer,
              biblical encouragement, evangelism and compassion.
            </p>

            <p>
              We desire to see individuals and families experience the hope of
              salvation, grow in the knowledge of God's Word and become
              faithful followers of Jesus Christ.
            </p>
          </div>
        </section>

        {/* SPIRITUAL GOALS */}
        <section className="og-spiritual-section">
          <SectionHeading
            eyebrow="OUR PURPOSE IN CHRIST"
            title="Our Spiritual Goals"
            description="Eight goals that guide our Gospel mission and spiritual service."
          />

          <div className="og-spiritual-grid">
            {spiritualGoals.map((goal, index) => {
              const Icon = goal.icon;

              return (
                <article className="og-spiritual-card" key={goal.title}>
                  <span className="og-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="og-spiritual-icon"><Icon size={23} /></span>
                  <h3>{goal.title}</h3>
                  <p>{goal.text}</p>
                  <span className="og-card-line" />
                </article>
              );
            })}
          </div>
        </section>

        {/* LOVE AND COMPASSION */}
        <section className="og-compassion-section">
          <div className="og-compassion-intro">
            <div className="og-compassion-symbol"><HeartHandshake size={29} /></div>
            <div>
              <span className="og-eyebrow">SERVING WITH THE LOVE OF CHRIST</span>
              <h2>Our Goals of Love and Compassion</h2>
            </div>
          </div>

          <p className="og-compassion-description">
            We also desire to express Christian love through appropriate acts
            of service. We seek to encourage and support people who are poor,
            sick, disabled, lonely, neglected or facing difficult circumstances.
          </p>

          <div className="og-compassion-subheading">
            <span><HandHeart size={19} /></span>
            <h3>We aim to:</h3>
          </div>

          <div className="og-compassion-grid">
            {compassionGoals.map((goal, index) => {
              const Icon = goal.icon;

              return (
                <article className="og-compassion-card" key={goal.text}>
                  <span className="og-compassion-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="og-compassion-card-icon"><Icon size={21} /></span>
                  <p>{goal.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* LONG-TERM DESIRE */}
        <section className="og-long-term-section">
          <div className="og-long-term-heading">
            <span className="og-long-term-icon"><Globe2 size={28} /></span>
            <div>
              <span className="og-eyebrow">LOOKING AHEAD</span>
              <h2>Our Long-Term Desire</h2>
            </div>
          </div>

          <p>
            Our long-term desire is to develop a worldwide fellowship of people
            who love God, follow Jesus Christ, pray for one another and serve
            humanity. We want this ministry to remain faithful to the Bible and
            committed to the Great Commission.
          </p>

          <p>
            We understand that every goal must be pursued through prayer, wise
            planning, responsible service and dependence upon God's grace. We
            do not promise that every prayer request will result in a particular
            outcome, but we commit ourselves to praying with faith and
            encouraging people to trust God.
          </p>

          <div className="og-long-term-points">
            <span><BookOpen size={17} /> Biblical Faithfulness</span>
            <span><MessageCircle size={17} /> Prayerful Dependence</span>
            <span><ShieldCheck size={17} /> Responsible Service</span>
          </div>
        </section>

        {/* FIRST VIDEO GALLERY */}
        <section className="og-feature-row">
          <div className="og-feature-video">
            <VideoGallery
              videos={firstVideos}
              title="Our Goal – Gospel and Faith"
              subtitle="Sharing the message of Christ and encouraging spiritual growth."
            />
          </div>

          <div className="og-feature-content">
            <div className="og-feature-icon"><Cross size={27} /></div>
            <span className="og-eyebrow">REACHING SOULS</span>
            <h2>Proclaiming the Gospel of Jesus Christ</h2>
            <p>
              Our desire is to share the message of Jesus Christ, encourage
              people to receive salvation through faith and help believers
              grow in the knowledge of God's Word.
            </p>
            <div className="og-feature-highlight">
              <BookText size={22} />
              <strong>
                To glorify God by sharing the hope and saving grace of Jesus Christ.
              </strong>
            </div>
          </div>
        </section>

        {/* SECOND VIDEO GALLERY */}
        <section className="og-feature-row og-feature-row-reverse">
          <div className="og-feature-video">
            <VideoGallery
              videos={secondVideos}
              title="Our Goal – Love and Service"
              subtitle="Encouraging families, fellowship and compassionate service."
            />
          </div>

          <div className="og-feature-content">
            <div className="og-feature-icon"><HeartHandshake size={27} /></div>
            <span className="og-eyebrow">SERVING HUMANITY</span>
            <h2>Strengthening Families and Serving Others</h2>
            <p>
              We seek to encourage people through prayer, fellowship, kindness
              and appropriate acts of service. We desire to see families
              strengthened and communities encouraged through the love of Christ.
            </p>
            <div className="og-service-tags">
              <span><Heart size={14} /> Love</span>
              <span><Users size={14} /> Families</span>
              <span><HandHeart size={14} /> Compassion</span>
              <span><Church size={14} /> Fellowship</span>
            </div>
          </div>
        </section>

        {/* BECOME PART OF OUR GOAL */}
        <section className="og-invitation-section">
          <div className="og-invitation-icon"><Users size={29} /></div>
          <div className="og-invitation-content">
            <span className="og-eyebrow">JOIN US IN THIS MISSION</span>
            <h2>Become Part of Our Goal</h2>

            <p>
              Dear friend, your prayers and participation can encourage this
              mission. Join us in praying for the lost, supporting the
              suffering, strengthening families and sharing the Gospel.
            </p>

            <p className="og-invitation-closing">
              Let us work together with one heart, one faith and one purpose:
              <strong> to glorify God and serve people in the love of Jesus Christ.</strong>
            </p>
          </div>
        </section>

        {/* PRAYER CONTACTS */}
        <section className="og-prayer-contact-section" id="og-contact">
          <div className="og-prayer-contact-heading">
            <span className="og-eyebrow">WE ARE HERE FOR YOU</span>
            <h2>Need Prayer or Spiritual Support?</h2>
            <p>
              Reach out to our prayer team. We welcome your prayer requests
              and would be glad to stand with you in prayer.
            </p>
          </div>

          <div className="og-contact-groups">
            <PrayerContactGroup
              title="PRAYER FOR DELIVERANCE"
              icon={HandHeart}
            />
            <PrayerContactGroup
              title="PRAYER FOR MIRACLE"
              icon={Sparkles}
            />
          </div>
        </section>

        {/* BIBLE VERSES */}
        <BibleVerseSection />

        {/* FINAL CONTACT */}
        <section className="og-final-contact">
          <div className="og-final-contact-icon"><HeartHandshake size={27} /></div>
          <div className="og-final-contact-text">
            <h2>Let Us Serve Together in the Love of Christ</h2>
            <p>Join us in prayer and be part of this mission.</p>
          </div>
          <a
            href="#og-contact"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("og-contact")?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
          >
            Contact Us <ArrowRight size={17} />
          </a>
        </section>
      </div>
    </main>
  );
}

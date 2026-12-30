
import { useState } from "react";
import {
  BookOpen,
  HeartHandshake,
  Globe2,
  Phone,
  MessageCircle,
  Video,
  ShieldCheck,
  Heart,
  Cross,
  Sparkles,
  HandHeart,
  ArrowRight,
} from "lucide-react";

import "../../styles/pages/prayerTower/OnlinePrayerTowerPage.css";

const contacts = [
  { number: "+918754054789", whatsapp: "918754054789" },
  { number: "+919677486631", whatsapp: "919677486631" },
  { number: "+918124013328", whatsapp: "918124013328" },
  { number: "+918754685724", whatsapp: "918754685724" },
];

const purposeItems = [
  "Receive prayer requests from individuals and families.",
  "Pray for people facing sickness, suffering and difficult circumstances.",
  "Encourage families to seek God's guidance, peace and unity.",
  "Support people who desire spiritual growth and a deeper relationship with Christ.",
  "Encourage those who are discouraged, lonely or burdened.",
  "Pray for children, students, parents and elderly people.",
  "Share biblical promises and messages of hope.",
  "Encourage people to participate in online prayer meetings.",
  "Pray for the salvation of souls and the growth of God's Kingdom.",
  "Connect believers through prayer, fellowship and Christian encouragement.",
];

const firstVideoGroup = [
  "kWcni7EAJ18",
  "b4HEJFNOj8g",
  "2iVYeYf4ZXM",
  "EXH73yY9TvY",
];

const secondVideoGroup = [
  "hk2NgoFMBns",
  "tnMtb7I3A-o",
  "Gg2jpAu3nXA",
  "rk_EIlaqxiQ",
];

const oldTestamentVerses = [
  {
    reference: "2 Chronicles 7:14",
    text: "If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land.",
  },
  {
    reference: "Psalm 4:3",
    text: "But know that the LORD hath set apart him that is godly for himself: the LORD will hear when I call unto him.",
  },
  {
    reference: "Psalm 18:6",
    text: "In my distress I called upon the LORD, and cried unto my God: he heard my voice out of his temple, and my cry came before him, even into his ears.",
  },
  {
    reference: "Psalm 34:4",
    text: "I sought the LORD, and he heard me, and delivered me from all my fears.",
  },
  {
    reference: "Psalm 50:15",
    text: "And call upon me in the day of trouble: I will deliver thee, and thou shalt glorify me.",
  },
  {
    reference: "Psalm 61:2",
    text: "From the end of the earth will I cry unto thee, when my heart is overwhelmed: lead me to the rock that is higher than I.",
  },
  {
    reference: "Psalm 86:7",
    text: "In the day of my trouble I will call upon thee: for thou wilt answer me.",
  },
  {
    reference: "Psalm 102:17",
    text: "He will regard the prayer of the destitute, and not despise their prayer.",
  },
  {
    reference: "Isaiah 65:24",
    text: "And it shall come to pass, that before they call, I will answer; and while they are yet speaking, I will hear.",
  },
  {
    reference: "Jeremiah 29:12",
    text: "Then shall ye call upon me, and ye shall go and pray unto me, and I will hearken unto you.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 6:9",
    text: "After this manner therefore pray ye: Our Father which art in heaven, Hallowed be thy name.",
  },
  {
    reference: "Matthew 18:19",
    text: "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven.",
  },
  {
    reference: "Mark 11:24",
    text: "Therefore I say unto you, What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them.",
  },
  {
    reference: "Luke 11:9",
    text: "And I say unto you, Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.",
  },
  {
    reference: "John 14:13",
    text: "And whatsoever ye shall ask in my name, that will I do, that the Father may be glorified in the Son.",
  },
  {
    reference: "John 16:24",
    text: "Hitherto have ye asked nothing in my name: ask, and ye shall receive, that your joy may be full.",
  },
  {
    reference: "Romans 8:26",
    text: "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered.",
  },
  {
    reference: "Ephesians 6:18",
    text: "Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints;",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="opt-video-grid">
      {videos.map((videoId, index) => (
        <a
          className="opt-video-card"
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noreferrer"
          key={videoId}
          aria-label={`Watch prayer video ${index + 1}`}
        >
          <div className="opt-video-frame">
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt={`Online Prayer Tower video ${index + 1}`}
              loading="lazy"
            />
            <span className="opt-play-button">
              <Video size={27} fill="currentColor" />
            </span>
          </div>

          <div className="opt-video-caption">
            <span>PRAYER MINISTRY VIDEO</span>
            <ArrowRight size={17} />
          </div>
        </a>
      ))}
    </div>
  );
}

function VideoContentRow({
  videos,
  eyebrow,
  title,
  children,
  reverse = false,
}) {
  return (
    <section
      className={`opt-video-content-row ${
        reverse ? "opt-reverse" : ""
      }`}
    >
      <VideoGrid videos={videos} />

      <div className="opt-video-content">
        <span className="opt-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function PrayerContacts() {
  return (
    <section className="opt-contact-section" id="online-prayer-contact">
      <div className="opt-section-heading opt-center">
        <span className="opt-eyebrow">
          <HeartHandshake size={16} />
          WE ARE HERE TO PRAY WITH YOU
        </span>
        <h2>ONLINE PRAYER CONTACT</h2>
        <p>WhatsApp No.</p>
      </div>

      <div className="opt-contact-grid">
        {contacts.map((contact) => (
          <article className="opt-contact-card" key={contact.number}>
            <div className="opt-contact-icon">
              <Phone size={21} />
            </div>

            <strong>{contact.number}</strong>

            <div className="opt-contact-actions">
              <a href={`tel:${contact.number}`}>
                <Phone size={15} />
                Call
              </a>

              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PrayerTopics() {
  return (
    <section className="opt-prayer-topics">
      <div className="opt-section-heading opt-center">
        <span className="opt-eyebrow">PRAYER SUPPORT</span>
        <h2>PRAYER FOR EVERY NEED</h2>
      </div>

      <div className="opt-prayer-topic-grid">
        <article className="opt-prayer-topic-card">
          <div className="opt-topic-icon">
            <Heart size={27} />
          </div>
          <h3>PRAYER FOR CHRONIC DISEASE -</h3>
          <p>
            We welcome you to contact our ministry through the prayer
            contact numbers below.
          </p>
          <a href="#online-prayer-contact">
            WhatsApp No. <ArrowRight size={16} />
          </a>
        </article>

        <article className="opt-prayer-topic-card">
          <div className="opt-topic-icon">
            <Sparkles size={27} />
          </div>
          <h3>PRAYER AND MIRACLE -</h3>
          <p>
            Share your prayer concern with our ministry. We will seek
            to pray for you and encourage you through God's Word.
          </p>
          <a href="#online-prayer-contact">
            WhatsApp No. <ArrowRight size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <section className="opt-verses-section">
      <div className="opt-section-heading opt-center">
        <span className="opt-eyebrow">
          <BookOpen size={16} />
          GOD'S WORD FOR OUR LIVES
        </span>
        <h2>20 IMPORTANT BIBLE VERSES – ONLINE PRAYER TOWER</h2>
      </div>

      <div className="opt-testament-tabs">
        <button
          type="button"
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          <BookOpen size={18} />
          Old Testament
          <span>10 Verses</span>
        </button>

        <button
          type="button"
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          <Cross size={18} />
          New Testament
          <span>10 Verses</span>
        </button>
      </div>

      <div className="opt-verses-grid">
        {verses.map((verse, index) => (
          <article className="opt-verse-card" key={verse.reference}>
            <div className="opt-verse-top">
              <span className="opt-verse-number">
                {String(
                  activeTestament === "old" ? index + 1 : index + 11
                ).padStart(2, "0")}
              </span>
              <BookOpen size={19} />
            </div>

            <h3>{verse.reference}</h3>
            <p>“{verse.text}”</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function OnlinePrayerTowerPage() {
  return (
    <main className="opt-page">
      {/* HERO */}
      <section className="opt-hero">
        <div className="opt-hero-circle opt-circle-one" />
        <div className="opt-hero-circle opt-circle-two" />

        <div className="opt-container opt-hero-content">
          <span className="opt-hero-label">
            <Globe2 size={17} />
            PRAYER TOWER
          </span>

          <h1>ONLINE PRAYER TOWER</h1>

          <p className="opt-hero-theme">
            Connecting Hearts Across the World Through Prayer, Faith
            and the Love of Jesus Christ.
          </p>

          <div className="opt-hero-divider" />

          <h2>WELCOME TO OUR ONLINE PRAYER TOWER -</h2>
        </div>
      </section>

      <div className="opt-container">
        {/* WELCOME */}
        <section className="opt-intro-section">
          <div className="opt-intro-icon">
            <HeartHandshake size={35} />
          </div>

          <div className="opt-intro-content">
            <span className="opt-eyebrow">WELCOME</span>
            <h2>WELCOME TO OUR ONLINE PRAYER TOWER</h2>

            <p>
              Welcome to the <strong>ONLINE PRAYER TOWER –
              INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>.
            </p>

            <p>
              In today's world, many people face challenges that they
              cannot easily share with others. Some are struggling with
              sickness, family problems, loneliness, financial
              difficulties, fear, anxiety or spiritual burdens. Many
              are searching for comfort, hope and direction.
            </p>

            <p>
              Our Online Prayer Tower is established with the desire
              to make prayer support and biblical encouragement
              accessible to people, wherever they may be. Through
              telephone, WhatsApp, email and online communication,
              we seek to connect with individuals and families who
              desire prayer and spiritual encouragement.
            </p>

            <p>
              We believe that distance is not a barrier to prayer.
              People living in different cities, states and countries
              can unite in faith and pray to our Heavenly Father in
              the name of Jesus Christ.
            </p>
          </div>
        </section>

        {/* OUR PURPOSE */}
        <section className="opt-purpose-section">
          <div className="opt-section-heading">
            <span className="opt-eyebrow">
              <HandHeart size={16} />
              OUR MISSION
            </span>
            <h2>OUR PURPOSE</h2>
            <p>Our Online Prayer Tower seeks to:</p>
          </div>

          <div className="opt-purpose-grid">
            {purposeItems.map((item, index) => (
              <article className="opt-purpose-card" key={item}>
                <span className="opt-purpose-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FIRST ROW: VIDEOS LEFT, CONTENT RIGHT */}
        <VideoContentRow
          videos={firstVideoGroup}
          eyebrow="ONLINE PRAYER SUPPORT"
          title="HOW TO RECEIVE ONLINE PRAYER SUPPORT"
        >
          <p>
            If you need prayer, you are welcome to contact our ministry
            through the telephone numbers, WhatsApp or email addresses
            provided on our Contact Us page.
          </p>

          <p>
            When sending a prayer request, kindly share your name,
            your prayer concern and any information you are comfortable
            sharing. Please avoid sending passwords, bank details or
            other sensitive personal information.
          </p>

          <p>
            Our ministry will seek to pray for your request and provide
            biblical encouragement through the available communication
            channels. Online meeting links and arrangements may be
            obtained by contacting the ministry.
          </p>
        </VideoContentRow>

        {/* SECOND ROW: CONTENT LEFT, VIDEOS RIGHT */}
        <VideoContentRow
          videos={secondVideoGroup}
          eyebrow="PRAYER AND ENCOURAGEMENT"
          title="PRAYER FOR EVERY NEED"
          reverse
        >
          <p>
            You may approach us for prayer concerning your personal
            life, family, health, education, employment, spiritual
            growth, salvation and other challenges.
          </p>

          <p>
            We encourage everyone to trust God, remain steadfast in
            prayer and seek appropriate professional help wherever
            necessary. Prayer support does not replace medical care
            or emergency services.
          </p>

          <div className="opt-info-note">
            <ShieldCheck size={23} />
            <span>
              Prayer support and biblical encouragement for individuals
              and families.
            </span>
          </div>
        </VideoContentRow>

        {/* JOIN OUR WORLDWIDE PRAYER FAMILY */}
        <section className="opt-join-section">
          <div className="opt-join-icon">
            <Globe2 size={35} />
          </div>

          <div className="opt-join-content">
            <span className="opt-eyebrow">UNITED THROUGH PRAYER</span>
            <h2>JOIN OUR WORLDWIDE PRAYER FAMILY</h2>

            <p>
              Dear brother or sister, wherever you are, you are welcome
              to become part of this prayer family. Let us pray for one
              another, encourage one another and share the love of
              Jesus Christ.
            </p>

            <p>
              May our Online Prayer Tower become a means of spiritual
              encouragement, bringing people closer to God through
              His Word and prayer.
            </p>
          </div>
        </section>

        {/* MOTTO */}
        <div className="opt-motto">
          <Cross size={26} />
          <p>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE
            AND FAMILIES OF THE WORLD.
          </p>
        </div>

        {/* PRAYER TOPICS */}
        <PrayerTopics />

        {/* CONTACT NUMBERS - DISPLAYED ONCE */}
        <PrayerContacts />

        {/* OLD AND NEW TESTAMENT SELECTION */}
        <BibleVerses />

        {/* CLOSING PRAYER */}
        <section className="opt-closing-prayer">
          <div className="opt-prayer-heading">
            <div className="opt-prayer-icon">
              <HeartHandshake size={30} />
            </div>

            <span className="opt-eyebrow">LET US PRAY TOGETHER</span>

            <h2>
              A HEART-TOUCHING PRAYER FOR ONLINE PRAYER SUPPORT
            </h2>
          </div>

          <div className="opt-prayer-body">
            <p>
              Heavenly Father, we thank You for making it possible
              for people from different places to unite in prayer
              through this Online Prayer Tower.
            </p>

            <p>
              Lord, You know every person who visits this page and
              every request that is brought before You. Please
              remember the sick, the suffering, the lonely, the
              discouraged and the families facing difficult
              circumstances.
            </p>

            <p>
              Where there is fear, grant courage. Where there is
              confusion, give wisdom. Where there is sorrow, bring
              comfort. Where there is weakness, provide strength.
              Above all, draw every heart closer to Jesus Christ.
            </p>

            <p>
              Bless everyone who serves in this ministry. Help us
              receive every prayer request with compassion, maintain
              confidentiality and respond with wisdom and kindness.
            </p>

            <p>
              May this online ministry become a blessing to many
              people and may everything be done for Your glory.
            </p>

            <p>In the precious name of Jesus Christ we pray.</p>

            <strong className="opt-amen">AMEN.</strong>
          </div>
        </section>
      </div>
    </main>
  );
}

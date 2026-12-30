
import { useState } from "react";
import {
  Heart,
  HeartHandshake,
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  PlayCircle,
  Baby,
  HandHeart,
  ShieldCheck,
} from "lucide-react";
import "../../styles/pages/familyBlessings/HusbandAndWifePage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videos = [
  "T851IBK25f0",
  "nmdTMAziFn8",
  "XWmS37Hwjj4",
  "wnu0znPHyJI",
  "p6WTaOpL6Ro",
  "cwwIhditEiA",
  "QGeSesx2gAs",
  "JnbhFNrzLMo",
];

const oldTestament = [
  {
    reference: "Exodus 20:12",
    text: "Honour thy father and thy mother: that thy days may be long upon the land which the LORD thy God giveth thee.",
  },
  {
    reference: "Deuteronomy 4:9",
    text: "Only take heed to thyself, and keep thy soul diligently, lest thou forget the things which thine eyes have seen, and lest they depart from thy heart all the days of thy life: but teach them thy sons, and thy sons' sons;",
  },
  {
    reference: "Deuteronomy 6:6–7",
    text: "And these words, which I command thee this day, shall be in thine heart:\nAnd thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  {
    reference: "Psalm 78:4",
    text: "We will not hide them from their children, shewing to the generation to come the praises of the LORD, and his strength, and his wonderful works that he hath done.",
  },
  {
    reference: "Psalm 103:13",
    text: "Like as a father pitieth his children, so the LORD pitieth them that fear him.",
  },
  {
    reference: "Psalm 127:3",
    text: "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "Proverbs 1:8",
    text: "My son, hear the instruction of thy father, and forsake not the law of thy mother:",
  },
  {
    reference: "Proverbs 22:6",
    text: "Train up a child in the way he should go: and when he is old, he will not depart from it.",
  },
  {
    reference: "Proverbs 31:26",
    text: "She openeth her mouth with wisdom; and in her tongue is the law of kindness.",
  },
  {
    reference: "Isaiah 40:29",
    text: "He giveth power to the faint; and to them that have no might he increaseth strength.",
  },
];

const newTestament = [
  {
    reference: "Matthew 7:12",
    text: "Therefore all things whatsoever ye would that men should do to you, do ye even so to them: for this is the law and the prophets.",
  },
  {
    reference: "Luke 2:52",
    text: "And Jesus increased in wisdom and stature, and in favour with God and man.",
  },
  {
    reference: "Ephesians 4:2",
    text: "With all lowliness and meekness, with longsuffering, forbearing one another in love;",
  },
  {
    reference: "Ephesians 6:1–2",
    text: "Children, obey your parents in the Lord: for this is right.\nHonour thy father and mother; which is the first commandment with promise;",
  },
  {
    reference: "Ephesians 6:4",
    text: "And, ye fathers, provoke not your children to wrath: but bring them up in the nurture and admonition of the Lord.",
  },
  {
    reference: "Colossians 3:20–21",
    text: "Children, obey your parents in all things: for this is well pleasing unto the Lord.\nFathers, provoke not your children to anger, lest they be discouraged.",
  },
  {
    reference: "1 Timothy 5:8",
    text: "But if any provide not for his own, and specially for those of his own house, he hath denied the faith, and is worse than an infidel.",
  },
  {
    reference: "Titus 2:7",
    text: "In all things shewing thyself a pattern of good works: in doctrine shewing uncorruptness, gravity, sincerity,",
  },
  {
    reference: "James 1:5",
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  },
  {
    reference: "3 John 1:4",
    text: "I have no greater joy than to hear that my children walk in truth.",
  },
];

function VideoGrid({ items, label }) {
  return (
    <div className="haw-video-grid" aria-label={label}>
      {items.map((video, index) => (
        <a
          className="haw-video-card"
          href={`https://youtu.be/${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`YouTube video ${index + 1}`}
            loading="lazy"
          />
          <span className="haw-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactPanel({ heading, icon: Icon }) {
  return (
    <div className="haw-contact-panel">
      <div className="haw-contact-heading">
        <span className="haw-contact-icon">
          <Icon size={21} />
        </span>
        <div>
          <h3>{heading}</h3>
          <p>WhatsApp No.</p>
        </div>
      </div>

      <div className="haw-contact-list">
        {contacts.map((number) => (
          <div className="haw-contact-item" key={`${heading}-${number}`}>
            <span className="haw-contact-number">{number}</span>
            <div className="haw-contact-actions">
              <a
                className="haw-action haw-call"
                href={`tel:${number}`}
                aria-label={`Call ${number}`}
              >
                <Phone size={16} />
                <span>Call</span>
              </a>
              <a
                className="haw-action haw-whatsapp"
                href={`https://wa.me/${number.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VerseGroup({ title, verses, start }) {
  return (
    <section className="haw-verse-group">
      <h3 className="haw-testament-title">{title}</h3>
      <div className="haw-verses-grid">
        {verses.map((verse, index) => (
          <article className="haw-verse-card" key={verse.reference}>
            <span className="haw-verse-number">
              {String(start + index).padStart(2, "0")}
            </span>
            <div className="haw-verse-content">
              <h4>{verse.reference}</h4>
              <p style={{ whiteSpace: "pre-line" }}>“{verse.text}”</p>
            </div>
            <Cross className="haw-verse-cross" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ParentsBlessingsPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  const introduction = [
    "Parents are among the greatest blessings in a family. They carry the responsibility of loving, protecting, guiding, teaching and encouraging their children. Their words, decisions, behaviour and values can deeply influence the lives of the next generation. Therefore, parents should seek God's wisdom and strive to become good role models in their homes.",
    "Every parent desires to see their children grow in good health, wisdom, knowledge, good character, obedience, faith and success. They work hard, make sacrifices and often put their children's needs before their own. Their love and dedication deserve appreciation and respect.",
    "However, parenting is not always easy. Parents may face financial difficulties, health concerns, work pressures, disagreements, worries about their children's education and uncertainty about their future. Sometimes they feel discouraged because their children do not listen or follow the right path. During such times, parents need God's strength, patience and guidance.",
    "The Bible teaches parents to bring up their children in the instruction of the Lord. This responsibility begins with the example they set every day. Children learn not only from what parents say but also from what parents do. When parents practise honesty, kindness, prayer, forgiveness, discipline and respect, they teach valuable lessons through their own lives.",
  ];

  const firstVideoContent = [
    "Parents should create a home where children feel loved, safe and encouraged to speak openly. They should correct their children with wisdom and patience, without provoking or discouraging them. They should celebrate their children's progress, guide them through mistakes and help them develop responsibility and good character.",
  ];

  const secondVideoContent = [
    "Dear parents, your influence can become a lasting blessing in your children's lives. Do not lose heart when parenting becomes difficult. Pray for your children, guide them with God's Word and show them the love of Christ through your daily conduct. Remember that parents also need rest, encouragement and support.",
    "At INTERNATIONAL PRAYER LINE – GOD’S FAMILY, we desire to pray for parents, their health, their responsibilities and their children. May the Lord give every parent wisdom, strength, patience and a heart filled with love.",
  ];

  return (
    <main className="haw-page">
      <section className="haw-hero">
        <div className="haw-hero-decoration haw-decoration-one" />
        <div className="haw-hero-decoration haw-decoration-two" />

        <div className="haw-hero-content">
          <span className="haw-hero-label">
           FAMILY BLESSING
          </span>
          <span className="haw-hero-divider" />
          <p className="haw-hero-submenu">
          BLESSINGS – PARENTS
          </p>
          <p className="haw-hero-brand">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </p>
          <h1>
            God's Blessings for Parents – Becoming Role Models for Their
            Children
          </h1>
          <div className="haw-hero-bottom">
            <HeartHandshake size={20} />
            <span>Love • Wisdom • Patience • Guidance</span>
          </div>
        </div>
      </section>

      <section className="haw-intro-section haw-container">
        <div className="haw-section-kicker">
          <Heart size={18} />
          <span>BLESSINGS – PARENTS</span>
        </div>

        <div className="haw-intro-layout">
          <div className="haw-intro-mark">
            <HandHeart size={64} strokeWidth={1.25} />
            <span>Parents</span>
          </div>

          <div className="haw-intro-copy">
            {introduction.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="haw-video-section">
        <div className="haw-container haw-video-layout">
          <div className="haw-video-side">
            <VideoGrid
              items={videos.slice(0, 4)}
              label="First four parents blessing videos"
            />
          </div>

          <div className="haw-video-copy">
            <span className="haw-copy-icon">
              <BookOpen size={23} />
            </span>
            {firstVideoContent.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="haw-container haw-video-layout haw-video-layout-second">
          <div className="haw-video-copy">
            <span className="haw-copy-icon">
              <HeartHandshake size={23} />
            </span>
            {secondVideoContent.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="haw-video-side">
            <VideoGrid
              items={videos.slice(4, 8)}
              label="Second four parents blessing videos"
            />
          </div>
        </div>
      </section>

      <section className="haw-contact-section haw-container">
        <div className="haw-section-heading">
          <span className="haw-heading-icon">
            <Baby size={25} />
          </span>
          <div>
            <span className="haw-section-kicker">
              WE ARE HERE TO PRAY WITH YOU
            </span>
            <h2>Prayer Support</h2>
          </div>
        </div>

        <div className="haw-contact-grid">
          <ContactPanel heading="PRAYER FOR GIFT OF CHILD -" icon={Baby} />
          <ContactPanel
            heading="PRAYER FOR CHILD BLESSING -"
            icon={ShieldCheck}
          />
        </div>
      </section>

      <section className="haw-bible-section">
        <div className="haw-container">
          <div className="haw-section-heading haw-bible-heading">
            <span className="haw-heading-icon">
              <BookOpen size={25} />
            </span>
            <div>
              <span className="haw-section-kicker">
                GOD'S WORD FOR PARENTS
              </span>
              <h2>20 Important Bible Verses for Parents (KJV)</h2>
            </div>
          </div>

          <div className="haw-bible-tabs">
            <button
              type="button"
              className={activeTestament === "old" ? "active" : ""}
              onClick={() => setActiveTestament("old")}
            >
              Old Testament – 10 Bible Verses
            </button>
            <button
              type="button"
              className={activeTestament === "new" ? "active" : ""}
              onClick={() => setActiveTestament("new")}
            >
              New Testament – 10 Bible Verses
            </button>
          </div>

          {activeTestament === "old" ? (
            <VerseGroup
              title="Old Testament – 10 Bible Verses"
              verses={oldTestament}
              start={1}
            />
          ) : (
            <VerseGroup
              title="New Testament – 10 Bible Verses"
              verses={newTestament}
              start={11}
            />
          )}
        </div>
      </section>

      <section className="haw-prayer-section haw-container">
        <div className="haw-prayer-card">
          <div className="haw-prayer-title">
            <span className="haw-prayer-icon">
              <HeartHandshake size={28} />
            </span>
            <div>
              <span className="haw-section-kicker">
                LET US PRAY TOGETHER
              </span>
              <h2>A Prayer for Parents</h2>
            </div>
          </div>

          <div className="haw-prayer-text">
            <p>Heavenly Father,</p>

            <p>
              We thank You for every father and mother. Thank You for their
              love, sacrifices, responsibilities and dedication towards their
              children. We come before You in the precious name of Jesus Christ,
              asking for Your blessings upon all parents.
            </p>

            <p>
              Lord, grant parents good health, long life according to Your
              will, strength, wisdom and peace. When they become tired, renew
              their strength. When they feel worried, give them comfort. When
              they face difficult decisions, guide them with Your wisdom.
            </p>

            <p>
              Help every parent to become a good role model for their children.
              Teach them to speak with kindness, correct with patience, forgive
              sincerely and lead their families through prayer and godly
              conduct. Protect parents from unnecessary tension, discouragement
              and division.
            </p>

            <p>
              Bless their work and provide for their needs. Strengthen the
              relationship between parents and children. Help children to
              honour, respect and appreciate their parents.
            </p>

            <p>
              May every home become a place where children learn faith,
              honesty, responsibility, compassion and love. Let Your grace
              guide parents in every stage of their children's lives.
            </p>

            <p>
              In the precious name of Jesus Christ, we pray.{" "}
              <strong>AMEN.</strong>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

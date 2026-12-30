import { useState } from "react";
import {
  BookOpen,
  Brain,
  Heart,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  Phone,
  PlayCircle,
  Sprout,
} from "lucide-react";

import "../../styles/pages/prayerTower/SpiritualGrowthPage.css";

const contacts = [
  {
    number: "+918754054789",
    tel: "+918754054789",
    whatsapp: "918754054789",
  },
  {
    number: "+919677486631",
    tel: "+919677486631",
    whatsapp: "919677486631",
  },
  {
    number: "+918124013328",
    tel: "+918124013328",
    whatsapp: "918124013328",
  },
  {
    number: "+918754685724",
    tel: "+918754685724",
    whatsapp: "918754685724",
  },
];

const videoGroups = [
  [
    { id: "gHCenaZ4qpk", title: "Spiritual Growth Video 1" },
    { id: "9IvxUqSyYHs", title: "Spiritual Growth Video 2" },
    { id: "w8Ee6RQEBTQ", title: "Spiritual Growth Video 3" },
    { id: "dgalU9T7ZHU", title: "Spiritual Growth Video 4" },
  ],
  [
    { id: "PjOxxfnvN9w", title: "Spiritual Growth Video 5" },
    { id: "hURiJhVLHbA", title: "Spiritual Growth Video 6" },
    { id: "ulZhjILCiSI", title: "Spiritual Growth Video 7" },
    { id: "OmzX-QnfGNQ", title: "Spiritual Growth Video 8" },
  ],
];

const growthWays = [
  {
    title: "Read the Holy Bible Daily",
    text: "God's Word is spiritual nourishment. Reading and meditating on Scripture helps us understand God's character, promises, commandments and purpose for our lives.",
  },
  {
    title: "Develop a Consistent Prayer Life",
    text: "Prayer helps us maintain a personal relationship with God. Through prayer, we worship Him, confess our sins, express gratitude, seek guidance and bring our needs before Him.",
  },
  {
    title: "Seek the Guidance of the Holy Spirit",
    text: "The Holy Spirit helps believers understand God's truth, recognise what is right, resist temptation and grow in spiritual maturity.",
  },
  {
    title: "Practise What the Bible Teaches",
    text: "Spiritual growth is not measured only by how much Scripture we know. It should also be reflected in our daily conduct, including honesty, kindness, patience, forgiveness, self-control and love.",
  },
  {
    title: "Participate in Christian Fellowship",
    text: "Worshipping, praying and studying the Bible with other believers can strengthen our faith and encourage us during difficult seasons.",
  },
  {
    title: "Develop Spiritual Wisdom and Understanding",
    text: "Ask God for wisdom before making decisions. Learn to distinguish between what is pleasing to God and what may lead you away from His truth.",
  },
  {
    title: "Grow Through Trials",
    text: "Difficult circumstances can teach us patience, endurance and dependence upon God. Rather than allowing difficulties to destroy our faith, we can seek the Lord's strength and learn through every season.",
  },
  {
    title: "Become More Like Jesus",
    text: "The goal of spiritual growth is not pride or recognition. It is to develop Christlike character and demonstrate God's love through our lives.",
  },
];

const oldTestament = [
  {
    reference: "Joshua 1:8",
    verse:
      "This book of the law shall not depart out of thy mouth; but thou shalt meditate therein day and night, that thou mayest observe to do according to all that is written therein: for then thou shalt make thy way prosperous, and then thou shalt have good success.",
  },
  {
    reference: "Psalm 1:2",
    verse:
      "But his delight is in the law of the LORD; and in his law doth he meditate day and night.",
  },
  {
    reference: "Psalm 19:7",
    verse:
      "The law of the LORD is perfect, converting the soul: the testimony of the LORD is sure, making wise the simple.",
  },
  {
    reference: "Psalm 119:11",
    verse:
      "Thy word have I hid in mine heart, that I might not sin against thee.",
  },
  {
    reference: "Psalm 119:105",
    verse:
      "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "Proverbs 2:6",
    verse:
      "For the LORD giveth wisdom: out of his mouth cometh knowledge and understanding.",
  },
  {
    reference: "Proverbs 3:13",
    verse:
      "Happy is the man that findeth wisdom, and the man that getteth understanding.",
  },
  {
    reference: "Proverbs 4:7",
    verse:
      "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.",
  },
  {
    reference: "Isaiah 40:31",
    verse:
      "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
  },
  {
    reference: "Jeremiah 9:24",
    verse:
      "But let him that glorieth glory in this, that he understandeth and knoweth me, that I am the LORD which exercise lovingkindness, judgment, and righteousness, in the earth: for in these things I delight, saith the LORD.",
  },
];

const newTestament = [
  {
    reference: "John 15:5",
    verse:
      "I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.",
  },
  {
    reference: "Romans 12:2",
    verse:
      "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
  },
  {
    reference: "1 Corinthians 3:7",
    verse:
      "So then neither is he that planteth any thing, neither he that watereth; but God that giveth the increase.",
  },
  {
    reference: "2 Corinthians 3:18",
    verse:
      "But we all, with open face beholding as in a glass the glory of the Lord, are changed into the same image from glory to glory, even as by the Spirit of the Lord.",
  },
  {
    reference: "Ephesians 4:15",
    verse:
      "But speaking the truth in love, may grow up into him in all things, which is the head, even Christ:",
  },
  {
    reference: "Philippians 1:9",
    verse:
      "And this I pray, that your love may abound yet more and more in knowledge and in all judgment;",
  },
  {
    reference: "Colossians 1:9–10",
    verse:
      "For this cause we also, since the day we heard it, do not cease to pray for you, and to desire that ye might be filled with the knowledge of his will in all wisdom and spiritual understanding;\nThat ye might walk worthy of the Lord unto all pleasing, being fruitful in every good work, and increasing in the knowledge of God;",
  },
  {
    reference: "Colossians 2:6–7",
    verse:
      "As ye have therefore received Christ Jesus the Lord, so walk ye in him:\nRooted and built up in him, and stablished in the faith, as ye have been taught, abounding therein with thanksgiving.",
  },
  {
    reference: "2 Peter 3:18",
    verse:
      "But grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ. To him be glory both now and for ever. Amen.",
  },
  {
    reference: "Hebrews 5:14",
    verse:
      "But strong meat belongeth to them that are of full age, even those who by reason of use have their senses exercised to discern both good and evil.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="sg-video-grid">
      {videos.map((video) => (
        <a
          className="sg-video-card"
          href={`https://youtu.be/${video.id}`}
          target="_blank"
          rel="noreferrer"
          key={video.id}
          aria-label={`Watch ${video.title} on YouTube`}
        >
          <div className="sg-video-thumbnail">
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
            />
            <span className="sg-play-icon">
              <PlayCircle size={38} />
            </span>
          </div>
          <span className="sg-video-label">{video.title}</span>
        </a>
      ))}
    </div>
  );
}

function ContactSection() {
  return (
    <section className="sg-contact-section">
      <div className="sg-section-heading">
        <span className="sg-eyebrow">PRAYER SUPPORT</span>
        <h2>Connect With Our Prayer Line</h2>
      </div>

      <div className="sg-contact-headings">
        <div className="sg-contact-heading-card">
          <div className="sg-contact-icon">
            <Phone size={23} />
          </div>
          <h3>EMERGENCY PRAYER LINE NUMBER -</h3>
          <p>WhatsApp No.</p>
        </div>

        <div className="sg-contact-heading-card">
          <div className="sg-contact-icon">
            <HeartHandshake size={23} />
          </div>
          <h3>EMERGENCY PRAYER HELP WhatsApp NUMBER -</h3>
          <p>WhatsApp No.</p>
        </div>
      </div>

      <div className="sg-contact-list">
        {contacts.map((contact) => (
          <div className="sg-contact-item" key={contact.number}>
            <span className="sg-contact-number">
              <Phone size={17} />
              {contact.number}
            </span>

            <div className="sg-contact-actions">
              <a href={`tel:${contact.tel}`}>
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
          </div>
        ))}
      </div>
    </section>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");
  const verses =
    activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="sg-bible-section">
      <div className="sg-section-heading">
        <span className="sg-eyebrow">GROW THROUGH GOD'S WORD</span>
        <h2>20 Important Bible Verses About Spiritual Growth (KJV)</h2>
      </div>

      <div className="sg-testament-tabs">
        <button
          type="button"
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          <BookOpen size={17} />
          Old Testament – 10 Bible Verses
        </button>

        <button
          type="button"
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          <BookOpen size={17} />
          New Testament – 10 Bible Verses
        </button>
      </div>

      <div className="sg-verses-grid">
        {verses.map((item, index) => (
          <article className="sg-verse-card" key={item.reference}>
            <span className="sg-verse-number">
              {activeTestament === "old" ? index + 1 : index + 11}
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

export default function SpiritualGrowthPage() {
  return (
    <main className="sg-page">
      <section className="sg-hero">
        <div className="sg-hero-decoration sg-hero-decoration-one" />
        <div className="sg-hero-decoration sg-hero-decoration-two" />

        <div className="sg-container sg-hero-content">
          <span className="sg-hero-label">
            PRAYER TOWER 
          </span>

          <h1>FOR SPIRITUAL GROWTH</h1>

          <div className="sg-hero-line" />

          <h2>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>

          <p>Grow Daily in Divine Wisdom and Understanding</p>
        </div>
      </section>

      <div className="sg-container">
        <section className="sg-video-section">
          <div className="sg-video-row">
            <div className="sg-video-side">
              <VideoGrid videos={videoGroups[0]} />
            </div>

            <div className="sg-video-content">
              <p>
                Spiritual growth is an essential part of the Christian life.
                When a person receives Jesus Christ as Lord and Saviour, a new
                spiritual journey begins. Just as a newborn child needs
                nourishment and care to grow physically, a believer needs the
                Word of God, prayer, fellowship and the guidance of the Holy
                Spirit to grow spiritually.
              </p>

              <p>
                God does not want His children to remain spiritually immature.
                He desires us to grow in faith, wisdom, knowledge,
                understanding, love, humility and obedience. Spiritual growth
                is a lifelong journey in which our thoughts, attitudes, words
                and actions gradually become more like those of Jesus Christ.
              </p>
            </div>
          </div>

          <div className="sg-video-row sg-video-row-reverse">
            <div className="sg-video-content">
              <p>
                Dear friend, do not become discouraged if spiritual growth
                seems slow. Continue reading God's Word, praying faithfully
                and obeying what you learn. Spiritual maturity develops through
                daily dependence upon the Lord.
              </p>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we encourage believers to develop a strong foundation in
                Scripture, maintain a personal prayer life and grow in divine
                wisdom and understanding.
              </p>
            </div>

            <div className="sg-video-side">
              <VideoGrid videos={videoGroups[1]} />
            </div>
          </div>
        </section>

        <section className="sg-ways-section">
          <div className="sg-section-heading">
            <span className="sg-eyebrow">A DAILY WALK WITH GOD</span>
            <h2>Important Ways to Grow Spiritually</h2>
          </div>

          <div className="sg-ways-grid">
            {growthWays.map((item, index) => (
              <article className="sg-way-card" key={item.title}>
                <span className="sg-way-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="sg-way-icon">
                  {index === 0 && <BookOpen size={24} />}
                  {index === 1 && <Heart size={24} />}
                  {index === 2 && <Sprout size={24} />}
                  {index === 3 && <HeartHandshake size={24} />}
                  {index === 4 && <MessageCircle size={24} />}
                  {index === 5 && <Brain size={24} />}
                  {index === 6 && <Lightbulb size={24} />}
                  {index === 7 && <Heart size={24} />}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <ContactSection />

        <BibleVerses />
      </div>
    </main>
  );
}
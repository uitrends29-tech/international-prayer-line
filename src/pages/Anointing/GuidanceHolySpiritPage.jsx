
import { useState } from "react";
import {
  BookOpen,
  Cross,
  HeartHandshake,
  Phone,
  MessageCircle,
  Compass,
  ShieldCheck,
  Lightbulb,
  Heart,
  Users,
  HandHeart,
  CheckCircle2,
} from "lucide-react";

import "../../styles/pages/anointing/GuidanceHolySpiritPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const guidanceMethods = [
  {
    title: "Through the Word of God",
    description:
      "The Holy Spirit helps us understand the Scriptures and apply God's truth to our daily lives.",
    icon: BookOpen,
  },
  {
    title: "Through Prayer",
    description:
      "As we pray sincerely, we seek God's wisdom and direction rather than depending only on our own understanding.",
    icon: HeartHandshake,
  },
  {
    title: "Through Spiritual Discernment",
    description:
      "The Holy Spirit helps believers recognise what is consistent with God's Word and reject deception and false teachings.",
    icon: ShieldCheck,
  },
  {
    title: "Through Conviction and Correction",
    description:
      "He helps us recognise sin, correct our attitudes and return to the path of righteousness.",
    icon: Cross,
  },
  {
    title: "Through Wisdom in Decisions",
    description:
      "He strengthens us to make responsible decisions in our families, education, careers, relationships and ministries.",
    icon: Lightbulb,
  },
  {
    title: "Through Christian Fellowship",
    description:
      "God can use mature believers and spiritual leaders to encourage and guide us according to Scripture.",
    icon: Users,
  },
  {
    title: "Through Strength in Difficult Times",
    description:
      "The Holy Spirit comforts us, strengthens our faith and helps us remain faithful when life becomes difficult.",
    icon: HandHeart,
  },
];

const dailySteps = [
  "Begin each day with prayer and thanksgiving.",
  "Read and meditate upon the Holy Bible.",
  "Ask God for wisdom before making important decisions.",
  "Be willing to obey what God's Word teaches.",
  "Reject sinful habits and grow in holiness.",
  "Remain humble and open to correction.",
  "Develop the fruit of the Holy Spirit.",
  "Continue in Christian fellowship and faithful service.",
];

const videosFirst = [
  "kDOI3wmC9hs",
  "PWlcAucUUi8",
  "3WtKDukaQkA",
  "6sM-_Sv-2KA",
];

const videosSecond = [
  "L0tElSL7rOA",
  "jqlQ5_oqKGI",
  "7DqL3I4MrJg",
];

const oldTestamentVerses = [
  {
    reference: "Psalm 25:4",
    verse: "Shew me thy ways, O LORD; teach me thy paths.",
  },
  {
    reference: "Psalm 32:8",
    verse:
      "I will instruct thee and teach thee in the way which thou shalt go: I will guide thee with mine eye.",
  },
  {
    reference: "Psalm 48:14",
    verse:
      "For this God is our God for ever and ever: he will be our guide even unto death.",
  },
  {
    reference: "Psalm 73:24",
    verse:
      "Thou shalt guide me with thy counsel, and afterward receive me to glory.",
  },
  {
    reference: "Psalm 143:10",
    verse:
      "Teach me to do thy will; for thou art my God: thy spirit is good; lead me into the land of uprightness.",
  },
  {
    reference: "Proverbs 3:5–6",
    verse:
      "Trust in the LORD with all thine heart; and lean not unto thine own understanding.\nIn all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Isaiah 30:21",
    verse:
      "And thine ears shall hear a word behind thee, saying, This is the way, walk ye in it, when ye turn to the right hand, and when ye turn to the left.",
  },
  {
    reference: "Isaiah 48:17",
    verse:
      "Thus saith the LORD, thy Redeemer, the Holy One of Israel; I am the LORD thy God which teacheth thee to profit, which leadeth thee by the way that thou shouldest go.",
  },
  {
    reference: "Ezekiel 36:27",
    verse:
      "And I will put my spirit within you, and cause you to walk in my statutes, and ye shall keep my judgments, and do them.",
  },
  {
    reference: "Nehemiah 9:20",
    verse:
      "Thou gavest also thy good spirit to instruct them, and withheldest not thy manna from their mouth, and gavest them water for their thirst.",
  },
];

const newTestamentVerses = [
  {
    reference: "John 14:26",
    verse:
      "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
  },
  {
    reference: "John 16:13",
    verse:
      "Howbeit when he, the Spirit of truth, is come, he will guide you into all truth: for he shall not speak of himself; but whatsoever he shall hear, that shall he speak: and he will shew you things to come.",
  },
  {
    reference: "Acts 13:2",
    verse:
      "As they ministered to the Lord, and fasted, the Holy Ghost said, Separate me Barnabas and Saul for the work whereunto I have called them.",
  },
  {
    reference: "Acts 16:6",
    verse:
      "Now when they had gone throughout Phrygia and the region of Galatia, and were forbidden of the Holy Ghost to preach the word in Asia,",
  },
  {
    reference: "Romans 8:14",
    verse:
      "For as many as are led by the Spirit of God, they are the sons of God.",
  },
  {
    reference: "Romans 8:26",
    verse:
      "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered.",
  },
  {
    reference: "Galatians 5:16",
    verse:
      "This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.",
  },
  {
    reference: "Galatians 5:25",
    verse:
      "If we live in the Spirit, let us also walk in the Spirit.",
  },
  {
    reference: "Ephesians 1:17",
    verse:
      "That the God of our Lord Jesus Christ, the Father of glory, may give unto you the spirit of wisdom and revelation in the knowledge of him:",
  },
  {
    reference: "1 John 2:27",
    verse:
      "But the anointing which ye have received of him abideth in you, and ye need not that any man teach you: but as the same anointing teacheth you of all things, and is truth, and is no lie, and even as it hath taught you, ye shall abide in him.",
  },
];

function GuidanceHero() {
  return (
    <section className="guidance-hero">
      <div className="guidance-hero-shape guidance-shape-one" />
      <div className="guidance-hero-shape guidance-shape-two" />

      <div className="guidance-hero-content">
        <span>ANOINTING</span>
        <h1>GUIDANCE OF THE HOLY SPIRIT</h1>
        <div className="guidance-hero-line" />
      </div>
    </section>
  );
}

function GuidanceIntroduction() {
  return (
    <section className="guidance-intro-section">
      <div className="guidance-container">
        <div className="guidance-intro-heading">
          <span className="guidance-eyebrow">DIVINE DIRECTION</span>
          <h2>
            WALKING WITH THE HOLY SPIRIT – DIVINE GUIDANCE THROUGHOUT OUR LIVES
          </h2>
        </div>

        <div className="guidance-intro-content">
          <p>
            Every Christian needs the guidance of the Holy Spirit. Our journey
            through life involves many decisions, responsibilities, challenges
            and uncertainties. Sometimes we do not know which direction to take,
            what decision to make or how to respond to difficult situations.
            Human wisdom alone is not always sufficient. We need God's wisdom,
            direction and understanding.
          </p>

          <p>
            The Holy Spirit is our Comforter, Teacher and Guide. Jesus promised
            His disciples that the Spirit of truth would guide them into all
            truth. He helps believers understand God's Word, recognise what is
            right, grow in faith and live according to the will of God.
          </p>

          <p>
            At <strong>GOD’S FAMILY</strong>, we encourage every believer to
            develop a lifelong relationship with the Holy Spirit and depend
            upon His guidance in every area of life.
          </p>
        </div>
      </div>
    </section>
  );
}

function GuidanceMethodsSection() {
  return (
    <section className="guidance-methods-section">
      <div className="guidance-container">
        <div className="guidance-section-heading">
          <span className="guidance-eyebrow">DIVINE GUIDANCE</span>
          <h2>HOW DOES THE HOLY SPIRIT GUIDE US?</h2>
        </div>

        <div className="guidance-methods-grid">
          {guidanceMethods.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="guidance-method-card" key={item.title}>
                <div className="guidance-method-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div className="guidance-method-icon">
                    <Icon size={21} />
                  </div>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GuidanceVideoGrid({ videos }) {
  return (
    <div className="guidance-video-grid">
      {videos.map((video, index) => (
        <div className="guidance-video-card" key={video}>
          <iframe
            src={`https://www.youtube.com/embed/${video}`}
            title={`Guidance of the Holy Spirit video ${index + 1}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

function GuidanceVideoSections() {
  return (
    <section className="guidance-video-sections">
      <div className="guidance-container">
        <div className="guidance-video-layout guidance-video-first">
          <div className="guidance-video-column">
            <GuidanceVideoGrid videos={videosFirst} />
          </div>

          <div className="guidance-video-text">
            <span className="guidance-eyebrow">DAILY CHRISTIAN LIVING</span>
            <h2>HOW CAN WE WALK WITH THE HOLY SPIRIT EVERY DAY?</h2>

            <div className="guidance-daily-list">
              {dailySteps.map((step, index) => (
                <div className="guidance-daily-item" key={step}>
                  <CheckCircle2 size={18} />
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="guidance-video-layout guidance-video-second">
          <div className="guidance-video-text">
            <span className="guidance-eyebrow">A LIFELONG JOURNEY</span>
            <h2>A LIFELONG JOURNEY WITH THE HOLY SPIRIT</h2>

            <p>
              Walking with the Holy Spirit is not merely a one-time spiritual
              experience. It is a lifelong journey of faith, obedience,
              transformation and fellowship with God.
            </p>

            <p>
              Dear brother or sister, do not make important decisions based
              only on fear, pressure or temporary emotions. Test every
              spiritual impression against the Holy Bible, seek godly counsel
              and act with wisdom and responsibility. The Holy Spirit will
              never lead us contrary to the truth of God's Word.
            </p>

            <p>
              Allow Him to guide your thoughts, words, relationships, family
              life, ministry and future. As you continue walking with Him, may
              your life become increasingly fruitful and pleasing to God.
            </p>

            <p className="guidance-invitation">
              <strong>
                GOD’S FAMILY invites you to seek prayer support for divine
                guidance, spiritual wisdom, discernment and a deeper walk with
                the Holy Spirit.
              </strong>
            </p>
          </div>

          <div className="guidance-video-column">
            <GuidanceVideoGrid videos={videosSecond} />
          </div>
        </div>
      </div>
    </section>
  );
}

function GuidanceContactSection({ title }) {
  return (
    <section className="guidance-contact-section">
      <div className="guidance-contact-panel">
        <div className="guidance-contact-header">
          <div className="guidance-contact-icon">
            <HeartHandshake size={22} />
          </div>

          <div>
            <span>GOD’S FAMILY</span>
            <h2>{title}</h2>
          </div>
        </div>

        <div className="guidance-contact-list">
          {contacts.map((number, index) => {
            const formatted = number.replace(
              /(\+\d{2})(\d{5})(\d{5})/,
              "$1 $2 $3"
            );

            return (
              <div className="guidance-contact-row" key={number}>
                <div className="guidance-contact-detail">
                  <span className="guidance-contact-index">
                    0{index + 1}
                  </span>

                  <span className="guidance-contact-number">
                    {formatted}
                  </span>
                </div>

                <div className="guidance-contact-actions">
                  <a
                    href={`tel:${number}`}
                    className="guidance-call-button"
                    aria-label={`Call ${formatted}`}
                  >
                    <Phone size={16} />
                  </a>

                  <a
                    href={`https://wa.me/${number.replace("+", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="guidance-whatsapp-button"
                    aria-label={`WhatsApp ${formatted}`}
                  >
                    <MessageCircle size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GuidanceBibleSection() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <section className="guidance-bible-section">
      <div className="guidance-container">
        <div className="guidance-section-heading">
          <span className="guidance-eyebrow">GOD’S WORD</span>
          <h2>HOLY BIBLE VERSES – KJV</h2>
        </div>

        <div className="guidance-bible-tabs">
          <button
            type="button"
            className={
              activeTestament === "old"
                ? "guidance-bible-tab active"
                : "guidance-bible-tab"
            }
            onClick={() => setActiveTestament("old")}
          >
            Old Testament – 10 Verses
          </button>

          <button
            type="button"
            className={
              activeTestament === "new"
                ? "guidance-bible-tab active"
                : "guidance-bible-tab"
            }
            onClick={() => setActiveTestament("new")}
          >
            New Testament – 10 Verses
          </button>
        </div>

        <div className="guidance-bible-grid">
          {verses.map((item, index) => {
            const verseNumber =
              activeTestament === "old" ? index + 1 : index + 11;

            return (
              <article className="guidance-verse-card" key={item.reference}>
                <div className="guidance-verse-heading">
                  <span>{String(verseNumber).padStart(2, "0")}</span>
                  <h3>{item.reference}</h3>
                </div>

                <p>“{item.verse}”</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GuidancePrayerSection() {
  return (
    <section className="guidance-prayer-section">
      <div className="guidance-prayer-card">
        <div className="guidance-prayer-icon">
          <HeartHandshake size={27} />
        </div>

        <span className="guidance-eyebrow">A PRAYER FOR DIVINE GUIDANCE</span>

        <h2>OUR HEARTFELT PRAYER FOR THE GUIDANCE OF THE HOLY SPIRIT</h2>

        <div className="guidance-prayer-content">
          <p>
            Heavenly Father, our loving and gracious God, we come before Your
            holy presence in the precious name of our Lord Jesus Christ.
          </p>

          <p>
            Father, we thank You for giving us the Holy Spirit to comfort,
            teach, strengthen and guide us. We acknowledge that we need Your
            wisdom and direction in every area of our lives.
          </p>

          <p>
            Holy Spirit, guide our thoughts, words and actions. Teach us to
            understand the Holy Bible and help us to obey Your truth. Give us
            wisdom when we face difficult decisions and discernment to
            recognise what is right and pleasing to God.
          </p>

          <p>
            Guide our families, marriages, children, education, careers,
            ministries and every responsibility entrusted to us. Protect us
            from deception, wrong decisions and sinful influences.
          </p>

          <p>
            When we become discouraged, strengthen us. When we are confused,
            help us seek Your wisdom. When we make mistakes, correct us and
            lead us back to the right path.
          </p>

          <p>
            Father, help us to walk with the Holy Spirit every day of our
            lives. Let our character reflect the fruit of the Spirit, and may
            our lives bring honour and glory to Jesus Christ.
          </p>

          <p>
            In the precious and mighty name of our Lord Jesus Christ, we pray.
            Amen.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function GuidanceHolySpiritPage() {
  return (
    <main className="guidance-page">
      <GuidanceHero />

      <GuidanceIntroduction />

      <GuidanceMethodsSection />

      <GuidanceVideoSections />

      <GuidanceContactSection title="PRAYER LINE WHATSAPP NUMBER" />

      <GuidanceBibleSection />

      <GuidancePrayerSection />

      <GuidanceContactSection title="WHATSAPP NUMBER FOR HEALING" />
    </main>
  );
}

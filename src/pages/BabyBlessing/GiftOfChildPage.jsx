
import { useState } from "react";
import {
  Baby,
  Heart,
  BookOpen,
  Play,
  Phone,
  MessageCircle,
  HandHeart,
} from "lucide-react";

import "../../styles/pages/babyBlessing/GiftOfChildPage.css";

const videoGroupOne = [
  "0I1hHeBBihk",
  "xVclhu7vyyo",
  "qMNTkachG-8",
  "m_L9SjfSqZc",
];

const videoGroupTwo = [
  "ijtbRwRW81Y",
  "XtR88yn1sCU",
  "7N3G7JCqxf0",
  "0sZZ2P-sS_0",
];

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const oldTestamentVerses = [
  {
    reference: "Genesis 18:14",
    text: "Is any thing too hard for the LORD? At the time appointed I will return unto thee, according to the time of life, and Sarah shall have a son.",
  },
  {
    reference: "Genesis 21:1",
    text: "And the LORD visited Sarah as he had said, and the LORD did unto Sarah as he had spoken.",
  },
  {
    reference: "Genesis 25:21",
    text: "And Isaac intreated the LORD for his wife, because she was barren: and the LORD was intreated of him, and Rebekah his wife conceived.",
  },
  {
    reference: "Genesis 30:22",
    text: "And God remembered Rachel, and God hearkened to her, and opened her womb.",
  },
  {
    reference: "Exodus 23:26",
    text: "There shall nothing cast their young, nor be barren, in thy land: the number of thy days I will fulfil.",
  },
  {
    reference: "Deuteronomy 7:13",
    text: "And he will love thee, and bless thee, and multiply thee: he will also bless the fruit of thy womb, and the fruit of thy land, thy corn, and thy wine, and thine oil, the increase of thy kine, and the flocks of thy sheep, in the land which he sware unto thy fathers to give thee.",
  },
  {
    reference: "1 Samuel 1:10",
    text: "And she was in bitterness of soul, and prayed unto the LORD, and wept sore.",
  },
  {
    reference: "1 Samuel 1:27",
    text: "For this child I prayed; and the LORD hath given me my petition which I asked of him:",
  },
  {
    reference: "Psalm 113:9",
    text: "He maketh the barren woman to keep house, and to be a joyful mother of children. Praise ye the LORD.",
  },
  {
    reference: "Psalm 127:3",
    text: "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 6:8",
    text: "Be not ye therefore like unto them: for your Father knoweth what things ye have need of, before ye ask him.",
  },
  {
    reference: "Matthew 7:7",
    text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:",
  },
  {
    reference: "Matthew 19:26",
    text: "But Jesus beheld them, and said unto them, With men this is impossible; but with God all things are possible.",
  },
  {
    reference: "Mark 11:24",
    text: "Therefore I say unto you, What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them.",
  },
  {
    reference: "Luke 1:13",
    text: "But the angel said unto him, Fear not, Zacharias: for thy prayer is heard; and thy wife Elisabeth shall bear thee a son, and thou shalt call his name John.",
  },
  {
    reference: "Luke 1:37",
    text: "For with God nothing shall be impossible.",
  },
  {
    reference: "Luke 1:45",
    text: "And blessed is she that believed: for there shall be a performance of those things which were told her from the Lord.",
  },
  {
    reference: "Romans 12:12",
    text: "Rejoicing in hope; patient in tribulation; continuing instant in prayer;",
  },
  {
    reference: "Philippians 4:6",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
  },
  {
    reference: "1 Peter 5:7",
    text: "Casting all your care upon him; for he careth for you.",
  },
];

function VideoGrid({ videoIds }) {
  return (
    <div className="gc-video-grid">
      {videoIds.map((videoId, index) => (
        <a
          key={videoId}
          className="gc-video-card"
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch Gift of Child video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={`Gift of Child ministry video ${index + 1}`}
            loading="lazy"
          />

          <span className="gc-play-icon">
            <Play size={23} fill="currentColor" />
          </span>
        </a>
      ))}
    </div>
  );
}

function PrayerContactSection() {
  return (
    <section className="gc-section gc-contact-section">
      <div className="gc-section-heading">
        <span>PRAYER AND SUPPORT</span>
        <h2>Emergency Prayer Contact</h2>
      </div>

      <div className="gc-contact-headings">
        <div className="gc-contact-heading">
          <h3>EMERGENCY PAYER SUPPORT NUMBER -</h3>
          <span>WhatsApp No.</span>
        </div>

        <div className="gc-contact-heading">
          <h3>EMERGENCY PAYER HELP NUMBER -</h3>
          <span>WhatsApp No.</span>
        </div>
      </div>

      <div className="gc-contact-grid">
        {contacts.map((number) => (
          <article className="gc-contact-card" key={number}>
            <div className="gc-contact-number">
              <Phone size={18} />
              <strong>{number}</strong>
            </div>

            <div className="gc-contact-actions">
              <a href={`tel:${number}`}>
                <Phone size={15} />
                Call
              </a>

              <a
                href={`https://wa.me/${number.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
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

function BibleVersesSection() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old"
      ? oldTestamentVerses
      : newTestamentVerses;

  const startingNumber = activeTestament === "old" ? 1 : 11;

  return (
    <section className="gc-section gc-bible-section">
      <div className="gc-section-heading">
        <span>GOD'S WORD AND PROMISES</span>
        <h2>HOLY BIBLE VERSES – KJV</h2>
      </div>

      <div className="gc-testament-tabs">
        <button
          type="button"
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          Old Testament – 10 Verses
        </button>

        <button
          type="button"
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          New Testament – 10 Verses
        </button>
      </div>

      <div className="gc-verses-grid">
        {verses.map((verse, index) => (
          <article className="gc-verse-card" key={verse.reference}>
            <span className="gc-verse-count">
              {startingNumber + index}
            </span>

            <div className="gc-verse-content">
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function GiftOfChildPage() {
  return (
    <main className="gc-page">

      {/* PAGE HERO */}
      <header className="gc-hero">
        <div className="gc-hero-content">
          <span className="gc-ministry-name">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <div className="gc-hero-icon">
            <Baby size={38} strokeWidth={1.6} />
          </div>

          <span className="gc-hero-label">
            BABY BLESSING
          </span>

          <h1>
            THE PRECIOUS GIFT OF CONCEIVING AND GIVING BIRTH TO A CHILD
          </h1>

          <div className="gc-hero-divider" />
        </div>
      </header>

      <div className="gc-container">

        {/* INTRODUCTION */}
        <section className="gc-introduction">
          <div className="gc-intro-icon">
            <Heart size={25} />
          </div>

          <div className="gc-intro-content">
            <p>
              A child is one of the most precious blessings a family can
              receive. The desire to conceive and give birth to a child is
              a deeply personal and meaningful longing for many couples.
              Parenthood brings a special responsibility, joy and
              opportunity to nurture a new life with love.
            </p>

            <p>
              However, for some couples, the journey towards conceiving
              a child may be difficult. Months or years of waiting,
              medical challenges, disappointment and emotional pain can
              make this journey very difficult. Some couples may silently
              carry their sorrow without sharing it with anyone. We want
              you to know that you are not alone.
            </p>

            <p>
              At GOD’S FAMILY, we lovingly remember couples who are
              praying and hoping for the blessing of a child. We believe
              that every family deserves encouragement, compassion and
              prayer without judgement or shame.
            </p>
          </div>
        </section>

        {/* PRAYER SUPPORT */}
        <section className="gc-prayer-support">
          <div className="gc-section-heading gc-heading-left">
            <span>OUR MINISTRY</span>
            <h2>OUR PRAYER SUPPORT FOR COUPLES</h2>
          </div>

          <p className="gc-support-intro">
            We are committed to praying for:
          </p>

          <div className="gc-support-grid">
            <article className="gc-support-item">
              <span>01</span>
              <p>Couples who desire to conceive naturally.</p>
            </article>

            <article className="gc-support-item">
              <span>02</span>
              <p>Couples experiencing difficulties with conception.</p>
            </article>

            <article className="gc-support-item">
              <span>03</span>
              <p>Families who have been waiting for a child for many years.</p>
            </article>

            <article className="gc-support-item">
              <span>04</span>
              <p>Couples facing emotional pain and disappointment.</p>
            </article>

            <article className="gc-support-item">
              <span>05</span>
              <p>Expectant mothers and the healthy development of their babies.</p>
            </article>

            <article className="gc-support-item">
              <span>06</span>
              <p>Safe pregnancy, childbirth and recovery.</p>
            </article>

            <article className="gc-support-item gc-support-item-wide">
              <span>07</span>
              <p>
                Fathers and mothers preparing for the responsibilities
                of parenthood.
              </p>
            </article>
          </div>
        </section>

        {/* FIRST VIDEO GROUP - VIDEOS LEFT, CONTENT RIGHT */}
        <section className="gc-video-section">
          <div className="gc-video-column">
            <VideoGrid videoIds={videoGroupOne} />
          </div>

          <div className="gc-video-text">
            <p>
              The Bible tells us that Hannah poured out her heart before
              the Lord when she was deeply distressed because she had
              no child. God heard her prayer, and her story reminds us
              that we can bring our deepest sorrows and desires before
              Him (1 Samuel 1:10–20).
            </p>

            <p>
              Dear couples, do not allow your circumstances to destroy
              your love, unity or hope. Support one another, seek
              appropriate medical guidance and continue to trust God.
              We cannot promise that every prayer will be answered in
              the way or at the time we desire, but we can pray with
              you and encourage you through every season.
            </p>
          </div>
        </section>

        {/* SECOND VIDEO GROUP - CONTENT LEFT, VIDEOS RIGHT */}
        <section className="gc-video-section gc-video-section-reverse">
          <div className="gc-video-text">
            <p>
              May the Lord fill your hearts with peace, strengthen your
              marriage and guide you towards a future filled with His grace.
            </p>

            <p>
              You are welcome to contact GOD’S FAMILY for prayer support.
              Your request will be received with love, respect and compassion.
            </p>
          </div>

          <div className="gc-video-column">
            <VideoGrid videoIds={videoGroupTwo} />
          </div>
        </section>

        {/* CONTACT */}
        <PrayerContactSection />

        {/* BIBLE VERSES */}
        <BibleVersesSection />

        {/* FINAL MINISTRY MARK */}
        <section className="gc-final-mark">
          <HandHeart size={27} />
          <p>
            GOD’S FAMILY
          </p>
        </section>

      </div>
    </main>
  );
}

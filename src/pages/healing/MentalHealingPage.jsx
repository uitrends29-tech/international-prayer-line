
import React, { useState } from "react";
import {
  Brain,
  HeartHandshake,
  Heart,
  Users,
  ShieldCheck,
  Phone,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

import "../../styles/pages/healing/MentalHealingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videosLeft = [
  "_LEmaY909fA",
  "zMd94IXzhFM",
  "PS9isK3UyB0",
  "EH4erw_eYco",
];

const videosRight = [
  "GUG404Lv2_c",
  "81kBc4fwI9s",
  "aLm4zF8oE28",
  "VrNZWs1Reig",
];

const oldTestament = [
  {
    reference: "Deuteronomy 31:8",
    verse:
      "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.",
  },
  {
    reference: "Psalm 23:4",
    verse:
      "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  },
  {
    reference: "Psalm 27:1",
    verse:
      "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
  },
  {
    reference: "Psalm 34:18",
    verse:
      "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  },
  {
    reference: "Psalm 42:11",
    verse:
      "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God.",
  },
  {
    reference: "Psalm 55:22",
    verse:
      "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
  },
  {
    reference: "Psalm 94:19",
    verse:
      "In the multitude of my thoughts within me thy comforts delight my soul.",
  },
  {
    reference: "Psalm 147:3",
    verse:
      "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "Isaiah 26:3",
    verse:
      "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
  },
  {
    reference: "Isaiah 41:10",
    verse:
      "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
];

const newTestament = [
  {
    reference: "Matthew 6:34",
    verse:
      "Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself. Sufficient unto the day is the evil thereof.",
  },
  {
    reference: "Matthew 11:28",
    verse:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "John 14:27",
    verse:
      "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
  },
  {
    reference: "Romans 8:26",
    verse:
      "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered.",
  },
  {
    reference: "Romans 12:2",
    verse:
      "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
  },
  {
    reference: "1 Corinthians 10:13",
    verse:
      "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
  },
  {
    reference: "2 Corinthians 1:3–4",
    verse:
      "Blessed be God, even the Father of our Lord Jesus Christ, the Father of mercies, and the God of all comfort;\nWho comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble, by the comfort wherewith we ourselves are comforted of God.",
  },
  {
    reference: "Philippians 4:6–7",
    verse:
      "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "2 Timothy 1:7",
    verse:
      "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
  },
  {
    reference: "1 Peter 5:7",
    verse:
      "Casting all your care upon him; for he careth for you.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="mh-video-grid">
      {videos.map((video, index) => (
        <div className="mh-video-card" key={video}>
          <iframe
            src={`https://www.youtube.com/embed/${video}`}
            title={`Mental healing ministry video ${index + 1}`}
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

function ContactNumbers() {
  return (
    <div className="mh-contact-numbers">
      <p className="mh-contact-label">WhatsApp No.</p>

      <div className="mh-number-grid">
        {contacts.map((number) => (
          <div className="mh-number-card" key={number}>
            <span>{number.replace("+91", "+91 ")}</span>

            <div className="mh-number-actions">
              <a href={`tel:${number}`}>
                <Phone size={15} />
                Call
              </a>

              <a
                href={`https://wa.me/${number.replace("+", "")}`}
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
    </div>
  );
}

function BiblePromises() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="mh-bible-section">
      <div className="mh-section-heading">
        <span className="mh-eyebrow">GOD'S WORD</span>
        <h2>BIBLE PROMISES FOR MENTAL HEALING</h2>
      </div>

      <div className="mh-testament-tabs">
        <button
          type="button"
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          Old Testament
        </button>

        <button
          type="button"
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          New Testament
        </button>
      </div>

      <div className="mh-verse-grid">
        {verses.map((item, index) => (
          <article className="mh-verse-card" key={item.reference}>
            <span className="mh-verse-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3>{item.reference}</h3>
            <p>{item.verse}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function MentalHealingPage() {
  return (
    <div className="mh-page">
      {/* HERO */}

      <section className="mh-hero">
        <div className="mh-hero-circle mh-circle-one" />
        <div className="mh-hero-circle mh-circle-two" />

        <div className="mh-container mh-hero-content">
          <span className="mh-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h1>MENTAL HEALING</h1>

          <h2>
            MENTAL HEALING – PRAYER FOR INNER PEACE, EMOTIONAL
            STRENGTH AND A RENEWED MIND
          </h2>

          <div className="mh-hero-icon">
            <Brain size={43} strokeWidth={1.5} />
          </div>
        </div>
      </section>

      <main className="mh-container">
        {/* INTRODUCTION */}

        <section className="mh-intro-section">
          <div className="mh-intro-icon">
            <HeartHandshake size={35} />
          </div>

          <div className="mh-intro-content">
            <p>
              Mental and emotional well-being is an important part
              of our overall health. Just as our bodies can become
              sick, our minds and emotions can also experience
              difficulties that require understanding, compassion
              and care.
            </p>

            <p>
              Many people silently struggle with anxiety, depression,
              excessive fear, emotional distress, loneliness, grief,
              trauma, stress and other mental health conditions.
              These struggles may affect sleep, interest in daily
              activities, relationships, confidence and the ability
              to manage ordinary responsibilities.
            </p>

            <p>
              Mental health difficulties are not a reason for shame.
              Every person deserves love, respect, understanding and
              appropriate professional support. We should never blame,
              judge or call someone spiritually weak because they are
              experiencing mental or emotional challenges.
            </p>

            <p>
              At GOD’S FAMILY, we believe that God's love reaches
              every person. Through our Mental Healing Ministry,
              we offer prayer, biblical encouragement and compassionate
              support to those who are going through difficult times.
            </p>
          </div>
        </section>

        {/* PRAYER SUPPORT */}

        <section className="mh-support-section">
          <div className="mh-section-heading">
            <span className="mh-eyebrow">OUR MINISTRY</span>
            <h2>
              OUR PRAYER SUPPORT FOR MENTAL AND EMOTIONAL WELL-BEING
            </h2>
          </div>

          <div className="mh-support-grid">
            {[
              "Anxiety, excessive worry and fear.",
              "Depression, sadness and hopelessness.",
              "Emotional pain, grief and loneliness.",
              "Stress, mental exhaustion and burnout.",
              "Difficulties following traumatic experiences.",
              "Feelings of rejection, insecurity and discouragement.",
              "Mental health conditions requiring ongoing care.",
              "Families supporting loved ones with mental health challenges.",
            ].map((item, index) => (
              <article className="mh-support-card" key={item}>
                <span className="mh-support-card-icon">
                  {index % 2 === 0 ? (
                    <Heart size={23} />
                  ) : (
                    <ShieldCheck size={23} />
                  )}
                </span>

                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* GOD'S WORD */}

        <section className="mh-word-section">
          <div className="mh-word-heading">
            <div className="mh-word-icon">
              <HeartHandshake size={34} />
            </div>

            <div>
              <span className="mh-eyebrow">HOPE AND ENCOURAGEMENT</span>
              <h2>GOD'S WORD BRINGS COMFORT AND HOPE</h2>
            </div>
          </div>

          <div className="mh-word-content">
            <p>
              The Bible reminds us that God is near to those who are
              broken-hearted and that we can bring our burdens before
              Him. Through prayer, Scripture, Christian fellowship
              and spiritual encouragement, people can find comfort
              and hope during difficult seasons.
            </p>

            <p>
              We strongly encourage anyone experiencing mental health
              difficulties to seek help from qualified mental-health
              professionals, including psychiatrists, psychologists
              and counsellors. Professional treatment, prescribed
              medicines and appropriate care should never be stopped
              or replaced by prayer alone.
            </p>

            <p>
              If someone is experiencing thoughts of self-harm or
              suicide, they should seek immediate help from emergency
              services, a qualified professional or a trusted person
              who can help them access urgent care.
            </p>

            <p className="mh-word-highlight">
              Dear friend, your life is valuable. Your struggles do
              not reduce your worth. You deserve compassion, support
              and hope. You are not beyond God's love.
            </p>

            <p>
              GOD’S FAMILY welcomes your prayer requests. We are ready
              to pray for peace, emotional strength, encouragement
              and spiritual comfort.
            </p>
          </div>
        </section>

        {/* VIDEOS */}

        <section className="mh-video-section">
          <div className="mh-section-heading">
            <span className="mh-eyebrow">PRAYER AND ENCOURAGEMENT</span>
            <h2>MENTAL HEALING MINISTRY VIDEOS</h2>
          </div>

          <div className="mh-video-layout">
            <div className="mh-video-side">
              <VideoGrid videos={videosLeft} />
            </div>

            <div className="mh-video-message">
              <Brain size={39} />

              <h3>MENTAL HEALING</h3>

              <p>
                We believe in offering prayer and compassionate
                encouragement to people who are experiencing
                anxiety, depression, emotional distress, fear,
                loneliness and other mental health challenges.
              </p>
            </div>
          </div>

          <div className="mh-video-layout mh-video-layout-reverse">
            <div className="mh-video-message">
              <HeartHandshake size={39} />

              <h3>INNER PEACE AND EMOTIONAL STRENGTH</h3>

              <p>
                We invite people and families to seek prayer,
                encouragement and support. May God's love bring
                comfort and hope to every heart.
              </p>
            </div>

            <div className="mh-video-side">
              <VideoGrid videos={videosRight} />
            </div>
          </div>
        </section>

        {/* BIBLE PROMISES */}

        <BiblePromises />

        {/* HEARTFELT PRAYER */}

        <section className="mh-prayer-section">
          <div className="mh-prayer-card">
            <div className="mh-prayer-icon">
              <HeartHandshake size={37} />
            </div>

            <span className="mh-eyebrow">
              A PRAYER FOR COMFORT AND PEACE
            </span>

            <h2>OUR HEARTFELT PRAYER FOR MENTAL HEALING</h2>

            <div className="mh-prayer-text">
              <p>
                Heavenly Father, the God of all comfort and mercy,
                we come before You in the precious name of Jesus Christ.
              </p>

              <p>
                Lord, we pray for every person who is struggling with
                anxiety, depression, fear, sadness, loneliness,
                emotional pain and mental health difficulties.
                You know what they are experiencing, even when
                they cannot find the words to explain their feelings.
              </p>

              <p>
                Father, please surround them with Your love. Give
                them courage to seek help, strength to continue
                their treatment and hope for each new day. Calm
                their troubled hearts and help them find peace
                in Your presence.
              </p>

              <p>
                We pray for those who feel rejected, misunderstood
                or alone. Send caring people into their lives who
                will listen without judging and support them with
                patience and kindness.
              </p>

              <p>
                Bless mental health professionals, doctors,
                counsellors and caregivers with wisdom and compassion.
                Strengthen families who are supporting loved ones
                through difficult circumstances.
              </p>

              <p>
                Lord, remind every person that their life is precious
                and that they are worthy of love, dignity and care.
                May Your grace sustain them and Your peace comfort them.
              </p>

              <p>
                In the precious name of Jesus Christ, we pray. Amen.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="mh-contact-section">
          <div className="mh-contact-heading">
            <span className="mh-eyebrow">
              WE ARE HERE TO PRAY WITH YOU
            </span>

            <h2>MIRACLE PRAYER SUPPORT -</h2>

            <h3>HEALING AND DELIVERANCE -</h3>
          </div>

          <ContactNumbers />
        </section>

        <div className="mh-back-link">
          <a href="/healing">
            <ChevronRight size={17} />
            Back to Healing
          </a>
        </div>
      </main>
    </div>
  );
}

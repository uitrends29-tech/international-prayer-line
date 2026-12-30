import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  HeartPulse,
  HeartHandshake,
  Activity,
  Brain,
  Cross,
  Users,
  ShieldCheck,
  Phone,
  MessageCircle,
  BookOpen,
  HandHeart,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/pages/healing/HealingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videosLeft = ["rEACTz7nPAU", "5xT0Fdr3pS0", "y7fRyaNAuqQ", "9jAK0MXsS9U"];

const videosRight = [
  "sl_sTRMkXHI",
  "_N5Y-VhmCIA",
  "POfxJu_4stw",
  "ncwDow7JFQ0",
];

const healingMinistries = [
  {
    icon: <HeartPulse size={27} />,
    title: "Physical Healing",
    description:
      "Prayer for people suffering from different diseases, chronic illnesses, physical pain, weakness, disabilities and infirmities.",
  },
  {
    icon: <Brain size={27} />,
    title: "Mental Healing",
    description:
      "Prayer and compassionate encouragement for people experiencing anxiety, depression, emotional distress, fear, loneliness and other mental health challenges.",
  },
  {
    icon: <Cross size={27} />,
    title: "Spiritual Healing",
    description:
      "Prayer for people experiencing spiritual weakness, discouragement, guilt, broken relationships with God, loss of faith and desire for spiritual renewal.",
  },
  {
    icon: <Users size={27} />,
    title: "Family Support",
    description:
      "Prayer for families and caregivers supporting loved ones through sickness and difficult seasons.",
  },
  {
    icon: <ShieldCheck size={27} />,
    title: "Strength and Peace",
    description:
      "Prayer for courage, patience, hope and strength to face each day.",
  },
];

const oldTestament = [
  {
    reference: "Exodus 15:26",
    verse:
      "And said, If thou wilt diligently hearken to the voice of the LORD thy God, and wilt do that which is right in his sight, and wilt give ear to his commandments, and keep all his statutes, I will put none of these diseases upon thee, which I have brought upon the Egyptians: for I am the LORD that healeth thee.",
  },
  {
    reference: "Deuteronomy 31:8",
    verse:
      "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.",
  },
  {
    reference: "Psalm 30:2",
    verse: "O LORD my God, I cried unto thee, and thou hast healed me.",
  },
  {
    reference: "Psalm 34:17",
    verse:
      "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Psalm 41:3",
    verse:
      "The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.",
  },
  {
    reference: "Psalm 103:2–3",
    verse:
      "Bless the LORD, O my soul, and forget not all his benefits:\nWho forgiveth all thine iniquities; who healeth all thy diseases;",
  },
  {
    reference: "Psalm 107:20",
    verse:
      "He sent his word, and healed them, and delivered them from their destructions.",
  },
  {
    reference: "Psalm 147:3",
    verse: "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "Proverbs 4:20–22",
    verse:
      "My son, attend to my words; incline thine ear unto my sayings.\nLet them not depart from thine eyes; keep them in the midst of thine heart.\nFor they are life unto those that find them, and health to all their flesh.",
  },
  {
    reference: "Isaiah 41:10",
    verse:
      "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
];

const newTestament = [
  {
    reference: "Matthew 4:23",
    verse:
      "And Jesus went about all Galilee, teaching in their synagogues, and preaching the gospel of the kingdom, and healing all manner of sickness and all manner of disease among the people.",
  },
  {
    reference: "Matthew 8:17",
    verse:
      "That it might be fulfilled which was spoken by Esaias the prophet, saying, Himself took our infirmities, and bare our sicknesses.",
  },
  {
    reference: "Matthew 11:28",
    verse:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "Mark 5:34",
    verse:
      "And he said unto her, Daughter, thy faith hath made thee whole; go in peace, and be whole of thy plague.",
  },
  {
    reference: "Luke 4:18",
    verse:
      "The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised,",
  },
  {
    reference: "John 14:27",
    verse:
      "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
  },
  {
    reference: "Acts 10:38",
    verse:
      "How God anointed Jesus of Nazareth with the Holy Ghost and with power: who went about doing good, and healing all that were oppressed of the devil; for God was with him.",
  },
  {
    reference: "2 Corinthians 12:9",
    verse:
      "And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness. Most gladly therefore will I rather glory in my infirmities, that the power of Christ may rest upon me.",
  },
  {
    reference: "James 5:14",
    verse:
      "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord:",
  },
  {
    reference: "1 Peter 5:7",
    verse: "Casting all your care upon him; for he careth for you.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="heal-video-grid">
      {videos.map((video, index) => (
        <div className="heal-video-card" key={video}>
          <iframe
            src={`https://www.youtube.com/embed/${video}`}
            title={`Healing ministry video ${index + 1}`}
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

const healingSlides = [
  {
    label: "PHYSICAL HEALING",
    title: "God Is Our Source of Healing and Strength",
    description:
      "Prayer and encouragement for people experiencing sickness, physical pain, weakness and health difficulties.",
    buttonText: "Explore Physical Healing",
    link: "/divine-healing/physical-healing",
    icon: HeartPulse,
  },
  {
    label: "MENTAL HEALING",
    title: "Finding Peace, Comfort and Hope",
    description:
      "Prayerful support for people experiencing anxiety, emotional distress, fear, loneliness and mental health challenges.",
    buttonText: "Explore Mental Healing",
    link: "/divine-healing/mental-healing",
    icon: Brain,
  },
  {
    label: "SPIRITUAL HEALING",
    title: "Renew Your Faith and Spiritual Strength",
    description:
      "Prayer and biblical encouragement for spiritual renewal, strengthening faith and drawing closer to God.",
    buttonText: "Explore Spiritual Healing",
    link: "/divine-healing/spiritual-healing",
    icon: Cross,
  },
  {
    label: "COMPLETE DIVINE HEALING",
    title: "God Cares for Every Part of Our Lives",
    description:
      "Seeking God's comfort, peace, strength and guidance through physical, mental, emotional and spiritual difficulties.",
    buttonText: "Explore Complete Healing",
    link: "/divine-healing/complete-divine-healing",
    icon: ShieldCheck,
  },
];

function HealingHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % healingSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = healingSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + healingSlides.length) % healingSlides.length,
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % healingSlides.length);
  };

  return (
    <section className="heal-hero">
      <div className="heal-hero-circle heal-circle-one" />
      <div className="heal-hero-circle heal-circle-two" />

      <div className="heal-container heal-hero-inner">
        <div className="heal-hero-content" key={activeSlide}>
          <span className="heal-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <span className="heal-slide-category">
            <SlideIcon size={18} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="heal-hero-rule" />

          <p>{currentSlide.description}</p>

          <Link to={currentSlide.link} className="heal-hero-button">
            {currentSlide.buttonText}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="heal-hero-controls">
        <button
          type="button"
          className="heal-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="heal-hero-dots">
          {healingSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`heal-hero-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className="heal-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}

function ContactNumbers() {
  return (
    <div className="heal-contact-numbers">
      <p className="heal-contact-label">WhatsApp No.</p>

      <div className="heal-number-grid">
        {contacts.map((number) => (
          <div className="heal-number-card" key={number}>
            <span>{number.replace("+91", "+91 ")}</span>

            <div className="heal-number-actions">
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

  const verses = activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="heal-bible-section">
      <div className="heal-section-heading">
        <span className="heal-eyebrow">THE PROMISES OF GOD</span>
        <h2>BIBLE VERSES FOR HEALING</h2>
      </div>

      <div className="heal-testament-tabs">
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

      <div className="heal-verse-grid">
        {verses.map((item, index) => (
          <article className="heal-verse-card" key={item.reference}>
            <span className="heal-verse-number">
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

export default function HealingPage() {
  return (
    <div className="heal-page">
      {/* HERO */}
      <HealingHero />

      <main className="heal-container">
        {/* INTRODUCTION */}

        <section className="heal-intro-section">
          <div className="heal-intro-decoration">
            <HeartHandshake size={35} />
          </div>

          <div className="heal-intro-content">
            <p>
              Health is one of the precious blessings of life. When sickness,
              pain, weakness or suffering enters a family, it can affect not
              only the person who is ill but also everyone who loves and cares
              for that person. During such difficult moments, we need hope,
              encouragement, compassion and support.
            </p>

            <p>
              The Bible reveals that our God is compassionate and merciful.
              Throughout His earthly ministry, Jesus Christ showed great love
              and concern for the sick, suffering and broken-hearted. He
              welcomed people, listened to them, comforted them and demonstrated
              His love and power.
            </p>

            <p>
              At GOD’S FAMILY, we believe in the power of prayer for those who
              are experiencing physical, mental and spiritual suffering. Our
              Healing Ministry is dedicated to praying for people facing
              sickness, emotional distress, mental health challenges, spiritual
              struggles and various weaknesses in life.
            </p>
          </div>
        </section>

        {/* OUR HEALING MINISTRY */}

        <section className="heal-ministry-section">
          <div className="heal-section-heading">
            <span className="heal-eyebrow">OUR MINISTRY</span>
            <h2>OUR HEALING MINISTRY</h2>
            <p>We offer prayer support and biblical encouragement for:</p>
          </div>

          <div className="heal-ministry-grid">
            {healingMinistries.map((item, index) => (
              <article
                className={`heal-ministry-card heal-ministry-card-${index + 1}`}
                key={item.title}
              >
                <div className="heal-ministry-icon">{item.icon}</div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SUPPORT AND ENCOURAGEMENT */}

        <section className="heal-support-section">
          <div className="heal-support-icon">
            <HandHeart size={35} />
          </div>

          <div className="heal-support-content">
            <p>
              Through our Healing Ministry, we desire to provide prayerful
              comfort, hope and strength to people and families who are going
              through difficult circumstances. We encourage everyone to seek
              appropriate medical treatment and professional support whenever
              necessary. Prayer does not replace medical care, prescribed
              medicines, psychological treatment or emergency assistance.
            </p>

            <p>
              We believe that no person should feel alone in their suffering.
              God invites us to bring our fears, tears and difficulties before
              Him. We are here to pray, encourage and stand with you in faith,
              trusting in His love and mercy.
            </p>
          </div>
        </section>

        {/* OUR PRAYERFUL DESIRE */}

        <section className="heal-desire-section">
          <div className="heal-desire-icon">
            <Sparkles size={31} />
          </div>

          <div>
            <span className="heal-eyebrow">OUR PRAYERFUL DESIRE:</span>

            <p>
              May every suffering person receive compassionate care, renewed
              hope, inner peace and strength. May every family find comfort in
              God's presence, and may the love of Jesus Christ bring
              encouragement to every heart.
            </p>
          </div>
        </section>

        {/* VIDEOS - FIRST GROUP LEFT */}

        <section className="heal-video-section">
          <div className="heal-section-heading">
            <span className="heal-eyebrow">PRAYER AND ENCOURAGEMENT</span>
            <h2>HEALING MINISTRY VIDEOS</h2>
          </div>

          <div className="heal-video-layout">
            <div className="heal-video-side">
              <VideoGrid videos={videosLeft} />
            </div>

            <div className="heal-video-message">
              <div className="heal-video-message-icon">
                <HeartPulse size={38} />
              </div>

              <h3>HEALING AND PRAYER SUPPORT</h3>

              <p>
                Our Healing Ministry is dedicated to praying for people who are
                experiencing sickness, suffering, emotional distress and
                spiritual difficulties. We believe in bringing every concern
                before God through prayer and trusting in His love, mercy and
                compassion.
              </p>
            </div>
          </div>

          {/* SECOND GROUP RIGHT */}

          <div className="heal-video-layout heal-video-layout-reverse">
            <div className="heal-video-message">
              <div className="heal-video-message-icon">
                <HeartHandshake size={38} />
              </div>

              <h3>GOD IS OUR SOURCE OF COMFORT, STRENGTH AND HOPE</h3>

              <p>
                We invite individuals and families to seek prayer, encouragement
                and support during difficult seasons of life. May God's Word
                bring hope, His presence bring comfort and His grace strengthen
                every heart.
              </p>
            </div>

            <div className="heal-video-side">
              <VideoGrid videos={videosRight} />
            </div>
          </div>
        </section>

        {/* BIBLE VERSES */}

        <BiblePromises />

        {/* HEARTFELT PRAYER */}

        <section className="heal-prayer-section">
          <div className="heal-prayer-card">
            <div className="heal-prayer-icon">
              <HeartHandshake size={37} />
            </div>

            <span className="heal-eyebrow">
              A PRAYER FOR EVERY SUFFERING HEART
            </span>

            <h2>OUR HEARTFELT PRAYER FOR HEALING</h2>

            <div className="heal-prayer-text">
              <p>
                Heavenly Father, our loving and merciful God, we come before
                Your holy presence in the precious name of our Lord Jesus
                Christ.
              </p>

              <p>
                Father, we bring before You every person who is suffering from
                sickness, pain, weakness, emotional distress and spiritual
                struggles. You know every person's situation, every silent tear
                and every burden carried in the heart.
              </p>

              <p>
                Lord, please comfort the sick, strengthen the weak, encourage
                the discouraged and give peace to those who are afraid. Bless
                doctors, nurses, counsellors, caregivers and all those who are
                serving people in their time of need. Grant wisdom to those
                making medical decisions and provide the support each family
                requires.
              </p>

              <p>
                May Your Word bring hope, Your presence bring comfort and Your
                grace sustain everyone through difficult days. Restore strength,
                renew faith and fill every heart with Your peace.
              </p>

              <p>
                We ask all these things in the mighty and precious name of Jesus
                Christ. Amen.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="heal-contact-section">
          <div className="heal-contact-heading">
            <span className="heal-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>

            <h2>EMERGENCY PAYER HELPLINE -</h2>

            <h3>NEED ONLINE PRAYER HELP -</h3>
          </div>

          <ContactNumbers />
        </section>

        <div className="heal-back-link">
          <a href="/prayer-tower">
            <ChevronRight size={17} />
            Back to Prayer Tower
          </a>
        </div>
      </main>
    </div>
  );
}

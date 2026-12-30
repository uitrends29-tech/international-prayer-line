
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Shield,
  ShieldAlert,
  Cross,
  BookOpen,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  LockKeyhole,
  Eye,
  Swords,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/pages/divineProtection/DivineProtectionPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videos = [
  "XVfyuaeLNTo",
  "H7-Od8j-WXE",
  "Jv8LcrR5LE4",
  "BzWl1xB5Ow4",
  "y8rE_2eHObI",
  "RbChuvUFl5s",
  "xjPXwsJELt4",
  "MPrGIS3kT34",
];

const protectionAreas = [
  {
    icon: LockKeyhole,
    title: "From Power of Darkness:",
    text: "Learn about spiritual protection through Jesus Christ, the authority of God's Word, prayer, faith and the armour of God.",
  },
  {
    icon: ShieldCheck,
    title: "From Harms and Dangers:",
    text: "Seek God's protection and wisdom in daily life, during journeys, in homes, workplaces and dangerous circumstances.",
  },
  {
    icon: ShieldAlert,
    title: "From Enemies:",
    text: "Trust God for strength, guidance and protection when facing hostility, opposition, injustice, threats or conflict, while responding with wisdom and peace.",
  },
];

const oldTestament = [
  {
    reference: "Genesis 28:15",
    text: "And, behold, I am with thee, and will keep thee in all places whither thou goest, and will bring thee again into this land; for I will not leave thee, until I have done that which I have spoken to thee of.",
  },
  {
    reference: "Exodus 14:14",
    text: "The LORD shall fight for you, and ye shall hold your peace.",
  },
  {
    reference: "Deuteronomy 31:6",
    text: "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
  },
  {
    reference: "2 Samuel 22:3",
    text: "The God of my rock; in him will I trust: he is my shield, and the horn of my salvation, my high tower, and my refuge, my saviour; thou savest me from violence.",
  },
  {
    reference: "Psalm 18:2",
    text: "The LORD is my rock, and my fortress, and my deliverer; my God, my strength, in whom I will trust; my buckler, and the horn of my salvation, and my high tower.",
  },
  {
    reference: "Psalm 23:4",
    text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  },
  {
    reference: "Psalm 34:7",
    text: "The angel of the LORD encampeth round about them that fear him, and delivereth them.",
  },
  {
    reference: "Psalm 91:1–2",
    text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.\nI will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
  },
  {
    reference: "Proverbs 18:10",
    text: "The name of the LORD is a strong tower: the righteous runneth into it, and is safe.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
];

const newTestament = [
  {
    reference: "Matthew 6:13",
    text: "And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.",
  },
  {
    reference: "John 10:28",
    text: "And I give unto them eternal life; and they shall never perish, neither shall any man pluck them out of my hand.",
  },
  {
    reference: "Romans 8:31",
    text: "What shall we then say to these things? If God be for us, who can be against us?",
  },
  {
    reference: "Romans 8:38–39",
    text: "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,\nNor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
  },
  {
    reference: "1 Corinthians 10:13",
    text: "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
  },
  {
    reference: "2 Thessalonians 3:3",
    text: "But the Lord is faithful, who shall stablish you, and keep you from evil.",
  },
  {
    reference: "2 Timothy 4:18",
    text: "And the Lord shall deliver me from every evil work, and will preserve me unto his heavenly kingdom: to whom be glory for ever and ever. Amen.",
  },
  {
    reference: "Hebrews 13:6",
    text: "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do unto me.",
  },
  {
    reference: "1 Peter 5:8–9",
    text: "Be sober, be vigilant; because your adversary the devil, as a roaring lion, walketh about, seeking whom he may devour:\nWhom resist stedfast in the faith, knowing that the same afflictions are accomplished in your brethren that are in the world.",
  },
  {
    reference: "1 John 4:4",
    text: "Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.",
  },
];

const divineProtectionSlides = [
  {
    label: "FROM POWER OF DARKNESS",
    title: "Stand Strong Through the Power of God",
    description:
      "Learn about spiritual protection through Jesus Christ, the authority of God's Word, prayer, faith and the armour of God.",
    buttonText: "Explore Spiritual Protection",
    link: "/divine-protection/from-power-of-darkness",
    icon: LockKeyhole,
  },
  {
    label: "FROM HARMS AND DANGERS",
    title: "Trust God for Protection and Guidance",
    description:
      "Seek God's protection and wisdom in daily life, during journeys, in homes, workplaces and dangerous circumstances.",
    buttonText: "Explore Protection from Danger",
    link: "/divine-protection/from-harms-and-dangers",
    icon: ShieldCheck,
  },
  {
    label: "FROM ENEMIES",
    title: "Find Strength and Protection in God",
    description:
      "Trust God for strength, guidance and protection when facing hostility, opposition, injustice, threats or conflict.",
    buttonText: "Explore Protection from Enemies",
    link: "/divine-protection/from-enemies",
    icon: ShieldAlert,
  },
];

function DivineProtectionHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(
        (prev) => (prev + 1) % divineProtectionSlides.length
      );
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = divineProtectionSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + divineProtectionSlides.length) %
        divineProtectionSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide(
      (prev) => (prev + 1) % divineProtectionSlides.length
    );
  };

  return (
    <section className="dp-hero">
      <div className="dp-hero-pattern" />

      <div className="dp-hero-inner">
        <div className="dp-hero-content" key={activeSlide}>
          <span className="dp-hero-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY
          </span>

          <span className="dp-hero-label">
            <SlideIcon size={18} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="dp-hero-divider">
            <span />
            <ShieldCheck size={22} />
            <span />
          </div>

          <p>{currentSlide.description}</p>

          <Link
            to={currentSlide.link}
            className="dp-hero-button"
          >
            {currentSlide.buttonText}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="dp-hero-controls">
        <button
          type="button"
          className="dp-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="dp-hero-dots">
          {divineProtectionSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`dp-hero-dot ${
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
          className="dp-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}

function ContactPanel({ title }) {
  return (
    <article className="dp-contact-card">
      <div className="dp-contact-heading">
        <span className="dp-contact-icon">
          <HeartHandshake size={23} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>WhatsApp No.</p>
        </div>
      </div>

      <div className="dp-contact-list">
        {contacts.map((number) => (
          <div className="dp-contact-item" key={number}>
            <span className="dp-contact-number">{number}</span>

            <div className="dp-contact-actions">
              <a
                href={`tel:${number}`}
                className="dp-contact-action dp-call"
                aria-label={`Call ${number}`}
              >
                <Phone size={15} />
                <span>Call</span>
              </a>

              <a
                href={`https://wa.me/${number.replace("+", "")}`}
                className="dp-contact-action dp-whatsapp"
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function VideoGrid({ items }) {
  return (
    <div className="dp-video-grid">
      {items.map((video, index) => (
        <a
          className="dp-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noreferrer"
          key={`${video}-${index}`}
          aria-label={`Watch YouTube video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt=""
            loading="lazy"
          />
          <span className="dp-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

export default function DivineProtectionPage() {
  const [activeTab, setActiveTab] = useState("old");

  const verses = activeTab === "old" ? oldTestament : newTestament;

  return (
    <main className="dp-page">
      {/* HERO */}
      <DivineProtectionHero />

      {/* INTRODUCTION */}
      <section className="dp-intro-section">
        <div className="container">
          <div className="dp-intro-layout">
            <div className="dp-intro-decoration">
              <div className="dp-intro-icon">
                <ShieldCheck size={48} />
              </div>
              <span className="dp-intro-line" />
            </div>

            <div className="dp-content">
              <p>
                Divine protection is one of the precious promises and blessings
                that believers seek from our loving Heavenly Father. Every human
                being desires safety, security and peace in life. We want our
                homes, families, children, workplaces, journeys and daily
                activities to be protected from harm and danger. Above all, we
                need God's presence, wisdom and guidance to help us walk safely
                through the uncertainties of life.
              </p>

              <p>
                The Holy Bible reminds us that the Lord is our refuge, fortress,
                strength and ever-present help in times of trouble. His
                protection is not merely about physical safety; it also includes
                spiritual strength, wisdom, courage, guidance and the assurance
                that nothing can separate us from His love. When we trust in
                Him, we learn not to live under the control of fear, but to walk
                by faith and obedience.
              </p>

              <p>
                Life sometimes brings unexpected difficulties. People may
                experience accidents, illness, natural disasters, violence,
                threats, family problems, financial challenges and other
                dangerous situations. We cannot control every circumstance, but
                we can seek God's wisdom, take responsible precautions and trust
                Him to guide our steps. Prayer should encourage us to act
                wisely, not to take unnecessary risks or ignore practical safety
                measures.
              </p>

              <p>
                The Lord also teaches us to stand firm against evil, reject
                sinful practices and resist the influence of darkness through
                faith in Jesus Christ. Our protection begins with a close
                relationship with God, obedience to His Word, prayer and a life
                of righteousness. We should never respond to threats with
                hatred, revenge or violence, but seek God's guidance and pursue
                peace.
              </p>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
                desire to pray for individuals and families who are seeking
                God's protection, strength and guidance. Whether you are facing
                fear, spiritual struggles, threats, difficult circumstances or
                uncertainty about the future, we invite you to share your prayer
                requests with us. We are ready to encourage you through prayer
                and the promises of the Holy Bible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THREE AREAS OF DIVINE PROTECTION */}
      <section className="dp-areas-section">
        <div className="container">
          <div className="dp-section-heading">
            <span className="dp-section-icon">
              <ShieldCheck size={25} />
            </span>
            <h2>Three Areas of Divine Protection</h2>
            <span className="dp-heading-line" />
          </div>

          <div className="dp-areas-grid">
            {protectionAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <article className="dp-area-card" key={area.title}>
                  <div className="dp-area-top">
                    <span className="dp-area-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="dp-area-icon">
                      <Icon size={27} />
                    </span>
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                  <span className="dp-area-accent" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FIRST VIDEO SECTION - VIDEOS LEFT, CONTENT RIGHT */}
      <section className="dp-video-feature dp-video-feature-first">
        <div className="container">
          <div className="dp-video-feature-layout">
            <div className="dp-video-feature-media">
              <VideoGrid items={videos.slice(0, 4)} />
            </div>

            <div className="dp-video-feature-content">
              <div className="dp-feature-icon">
                <ShieldCheck size={27} />
              </div>

              <div className="dp-content">
                <p>
                  The Holy Bible reminds us that the Lord is our refuge,
                  fortress, strength and ever-present help in times of trouble.
                  His protection is not merely about physical safety; it also
                  includes spiritual strength, wisdom, courage, guidance and the
                  assurance that nothing can separate us from His love. When we
                  trust in Him, we learn not to live under the control of fear,
                  but to walk by faith and obedience.
                </p>

                <p>
                  Life sometimes brings unexpected difficulties. People may
                  experience accidents, illness, natural disasters, violence,
                  threats, family problems, financial challenges and other
                  dangerous situations. We cannot control every circumstance,
                  but we can seek God's wisdom, take responsible precautions and
                  trust Him to guide our steps. Prayer should encourage us to
                  act wisely, not to take unnecessary risks or ignore practical
                  safety measures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND VIDEO SECTION - CONTENT LEFT, VIDEOS RIGHT */}
      <section className="dp-video-feature dp-video-feature-second">
        <div className="container">
          <div className="dp-video-feature-layout dp-video-feature-reverse">
            <div className="dp-video-feature-content">
              <div className="dp-feature-icon">
                <HeartHandshake size={27} />
              </div>

              <div className="dp-content">
                <h2>An Invitation to You</h2>

                <p>
                  Dear friend, do not allow fear to control your heart. The Lord
                  knows your circumstances and invites you to place your trust
                  in Him. Pray for your family, children, loved ones and home.
                  Ask God for wisdom before making decisions, remain alert to
                  danger and take appropriate steps to protect yourself and
                  those entrusted to your care.
                </p>

                <p>
                  Remember that faith does not mean ignoring danger. It means
                  trusting God while walking wisely, responsibly and
                  courageously.
                </p>

                <p>
                  May the Lord be your refuge, your strength and your guide. May
                  His presence bring courage to your heart, wisdom to your
                  decisions and peace to your family.
                </p>
              </div>
            </div>

            <div className="dp-video-feature-media">
              <VideoGrid items={videos.slice(4, 8)} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section className="dp-contact-section">
        <div className="container">
          <div className="dp-section-heading">
            <span className="dp-section-icon">
              <HeartHandshake size={25} />
            </span>
            <h2>Prayer Help</h2>
            <span className="dp-heading-line" />
          </div>

          <div className="dp-contact-grid">
            <ContactPanel title="NEED ONLINE PRAYER HELP -" />
            <ContactPanel title="NEED PRAYER HELP -" />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="dp-bible-section">
        <div className="container">
          <div className="dp-section-heading">
            <span className="dp-section-icon">
              <BookOpen size={25} />
            </span>
            <h2>20 Important Bible Verses About Divine Protection (KJV)</h2>
            <span className="dp-heading-line" />
          </div>

          <div className="dp-bible-tabs">
            <button
              type="button"
              className={activeTab === "old" ? "active" : ""}
              onClick={() => setActiveTab("old")}
            >
              Old Testament – 10 Bible Verses
            </button>

            <button
              type="button"
              className={activeTab === "new" ? "active" : ""}
              onClick={() => setActiveTab("new")}
            >
              New Testament – 10 Bible Verses
            </button>
          </div>

          <div className="dp-verses-grid">
            {verses.map((verse, index) => (
              <article className="dp-verse-card" key={verse.reference}>
                <span className="dp-verse-number">
                  {activeTab === "old" ? index + 1 : index + 11}
                </span>

                <div className="dp-verse-content">
                  <h3>{verse.reference}</h3>
                  <p>{verse.text}</p>
                </div>

                <Cross className="dp-verse-cross" size={19} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRAYER */}
      <section className="dp-prayer-section">
        <div className="container">
          <div className="dp-prayer-card">
            <div className="dp-prayer-icon">
              <HeartHandshake size={32} />
            </div>

            <h2>A Prayer for Divine Protection</h2>

            <div className="dp-prayer-body">
              <p>Heavenly Father,</p>

              <p>
                We come before You in the precious name of our Lord Jesus
                Christ. Thank You for being our refuge, fortress, protector and
                ever-present help in times of trouble.
              </p>

              <p>
                Lord, we place our lives, families, children, homes, workplaces
                and journeys into Your loving hands. Protect us from evil,
                danger, violence, deception and every situation that threatens
                our safety and peace. Give us wisdom to recognise danger and
                courage to take the right steps.
              </p>

              <p>
                Strengthen us spiritually so that we may stand firm in faith and
                resist every temptation. Protect our hearts and minds from fear,
                hatred, bitterness and discouragement. Teach us to walk in Your
                truth and to depend upon Your promises.
              </p>

              <p>
                Father, remember those who are facing threats, persecution,
                injustice, violence or difficult circumstances. Give them
                safety, courage, wise guidance and access to people who can help
                them.
              </p>

              <p>
                May Your presence go before us, Your wisdom guide us and Your
                peace remain in our hearts. We trust in Your unfailing love.
              </p>

              <p>
                In the mighty name of Jesus Christ, we pray.{" "}
                <strong>AMEN.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

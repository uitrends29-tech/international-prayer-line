
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  BookOpen,
  Cross,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  ShieldCheck,
  Flame,
  Compass,
  Gift,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/pages/anointing/AnointingPage.css";


const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "LBMeqM4UMBM",
  "PMI3VMJl2Ls",
  "-rTbSkw81Es",
  "QS7ORZjwGQc",
];

const secondVideos = [
  "u3FR_5D9aUM",
  "ZxeAfvmzSuM",
  "aBXLsI6KMQ8",
  "YbtswEM8hfE",
];

const oldTestament = [
  {
    reference: "Isaiah 11:2",
    text: "And the spirit of the LORD shall rest upon him, the spirit of wisdom and understanding, the spirit of counsel and might, the spirit of knowledge and of the fear of the LORD;",
  },
  {
    reference: "Isaiah 32:15",
    text: "Until the spirit be poured upon us from on high, and the wilderness be a fruitful field, and the fruitful field be counted for a forest.",
  },
  {
    reference: "Isaiah 44:3",
    text: "For I will pour water upon him that is thirsty, and floods upon the dry ground: I will pour my spirit upon thy seed, and my blessing upon thine offspring:",
  },
  {
    reference: "Isaiah 59:21",
    text: "As for me, this is my covenant with them, saith the LORD; My spirit that is upon thee, and my words which I have put in thy mouth, shall not depart out of thy mouth, nor out of the mouth of thy seed, nor out of the mouth of thy seed's seed, saith the LORD, from henceforth and for ever.",
  },
  {
    reference: "Ezekiel 36:26",
    text: "A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh.",
  },
  {
    reference: "Ezekiel 36:27",
    text: "And I will put my spirit within you, and cause you to walk in my statutes, and ye shall keep my judgments, and do them.",
  },
  {
    reference: "Ezekiel 37:14",
    text: "And shall put my spirit in you, and ye shall live, and I shall place you in your own land: then shall ye know that I the LORD have spoken it, and performed it, saith the LORD.",
  },
  {
    reference: "Joel 2:28",
    text: "And it shall come to pass afterward, that I will pour out my spirit upon all flesh; and your sons and your daughters shall prophesy, your old men shall dream dreams, your young men shall see visions:",
  },
  {
    reference: "Zechariah 4:6",
    text: "Then he answered and spake unto me, saying, This is the word of the LORD unto Zerubbabel, saying, Not by might, nor by power, but by my spirit, saith the LORD of hosts.",
  },
  {
    reference: "Numbers 11:29",
    text: "And Moses said unto him, Enviest thou for my sake? would God that all the LORD'S people were prophets, and that the LORD would put his spirit upon them!",
  },
];

const newTestament = [
  {
    reference: "Luke 11:13",
    text: "If ye then, being evil, know how to give good gifts unto your children: how much more shall your heavenly Father give the Holy Spirit to them that ask him?",
  },
  {
    reference: "John 14:16",
    text: "And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever;",
  },
  {
    reference: "John 14:26",
    text: "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
  },
  {
    reference: "John 16:13",
    text: "Howbeit when he, the Spirit of truth, is come, he will guide you into all truth: for he shall not speak of himself; but whatsoever he shall hear, that shall he speak: and he will shew you things to come.",
  },
  {
    reference: "Acts 1:8",
    text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "Acts 2:4",
    text: "And they were all filled with the Holy Ghost, and began to speak with other tongues, as the Spirit gave them utterance.",
  },
  {
    reference: "Romans 8:14",
    text: "For as many as are led by the Spirit of God, they are the sons of God.",
  },
  {
    reference: "1 Corinthians 12:7",
    text: "But the manifestation of the Spirit is given to every man to profit withal.",
  },
  {
    reference: "Galatians 5:22–23",
    text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,\nMeekness, temperance: against such there is no law.",
  },
  {
    reference: "Ephesians 5:18",
    text: "And be not drunk with wine, wherein is excess; but be filled with the Spirit;",
  },
];

const ministryAreas = [
  {
    icon: <Flame />,
    title: "1. Baptism of the Holy Spirit:",
    description:
      "Understanding the biblical teaching about the baptism of the Holy Spirit, His power and His work in the lives of believers.",
  },
  {
    icon: <HandHeart />,
    title: "2. Receive Anointing:",
    description:
      "Praying for the presence, empowerment and strengthening of the Holy Spirit to live a faithful Christian life and serve God.",
  },
  {
    icon: <Gift />,
    title: "3. Gifts of the Holy Spirit:",
    description:
      "Learning about the different spiritual gifts given by the Holy Spirit for the building up of the Church and the service of others.",
  },
  {
    icon: <Compass />,
    title: "4. Guidance of the Holy Spirit:",
    description:
      "Understanding how the Holy Spirit guides, teaches, corrects, comforts and strengthens believers throughout their lives.",
  },
];

const reasons = [
  "To grow in our relationship with God.",
  "To understand and follow the Word of God.",
  "To receive spiritual strength and courage.",
  "To develop the fruit of the Spirit.",
  "To overcome temptation and live a holy life.",
  "To discover and use spiritual gifts responsibly.",
  "To serve others with love, humility and compassion.",
  "To become faithful witnesses of Jesus Christ.",
];

const anointingSlides = [
  {
    label: "BAPTISM OF THE HOLY SPIRIT",
    title: "Receive the Promise of the Holy Spirit",
    description:
      "Discover the biblical teaching about the baptism of the Holy Spirit and His work in the lives of believers.",
    buttonText: "Explore Baptism of the Holy Spirit",
    link: "/anointing/baptism-of-the-holy-spirit",
    icon: Flame,
  },
  {
    label: "RECEIVE ANOINTING",
    title: "Be Strengthened and Empowered by God",
    description:
      "Seek the presence, empowerment and strengthening of the Holy Spirit for faithful Christian living and service.",
    buttonText: "Explore Receive Anointing",
    link: "/anointing/receive-anointing",
    icon: HandHeart,
  },
  {
    label: "GIFTS OF THE HOLY SPIRIT",
    title: "Discover and Use Your Spiritual Gifts",
    description:
      "Learn about the spiritual gifts given by the Holy Spirit for building up the Church and serving others.",
    buttonText: "Explore Gifts of the Holy Spirit",
    link: "/anointing/gifts-of-the-holy-spirit",
    icon: Gift,
  },
  {
    label: "GUIDANCE OF THE HOLY SPIRIT",
    title: "Walk in the Guidance of the Holy Spirit",
    description:
      "Understand how the Holy Spirit teaches, guides, comforts and strengthens believers throughout their lives.",
    buttonText: "Explore Guidance of the Holy Spirit",
    link: "/anointing/guidance-of-the-holy-spirit",
    icon: Compass,
  },
];

function AnointingHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % anointingSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = anointingSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + anointingSlides.length) % anointingSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % anointingSlides.length);
  };

  return (
    <section className="anoint-hero">
      <div className="anoint-hero-decoration anoint-decoration-one" />
      <div className="anoint-hero-decoration anoint-decoration-two" />

      <div className="anoint-hero-inner">
        <div className="anoint-hero-content" key={activeSlide}>
          <span className="anoint-ministry-name">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <span className="anoint-slide-category">
            <SlideIcon size={18} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="anoint-hero-line" />

          <p>{currentSlide.description}</p>

          <Link to={currentSlide.link} className="anoint-hero-button">
            {currentSlide.buttonText}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="anoint-hero-controls">
        <button
          type="button"
          className="anoint-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="anoint-hero-dots">
          {anointingSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`anoint-hero-dot ${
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
          className="anoint-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}

function VideoGrid({ videos }) {
  return (
    <div className="anoint-video-grid">
      {videos.map((video, index) => (
        <a
          className="anoint-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open YouTube video ${index + 1}`}
          key={video}
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}`}
            title={`YouTube video ${index + 1}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <span className="anoint-video-caption">
            <PlayCircle size={17} /> Watch on YouTube
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="anoint-contact-grid">
      {contacts.map((number) => (
        <div className="anoint-contact-number" key={number}>
          <strong>{number}</strong>
          <div className="anoint-contact-actions">
            <a href={`tel:${number}`}>
              <Phone size={15} /> Call
            </a>
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");
  const verses = activeTestament === "old" ? oldTestament : newTestament;
  const startingNumber = activeTestament === "old" ? 1 : 11;

  return (
    <section className="anoint-section anoint-bible-section">
      <div className="anoint-section-title centered">
        <span className="anoint-eyebrow">KING JAMES VERSION (KJV)</span>
        <h2>HOLY BIBLE VERSES – KJV</h2>
      </div>

      <div className="anoint-tabs">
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

      <div className="anoint-verses-grid">
        {verses.map((verse, index) => (
          <article className="anoint-verse-card" key={verse.reference}>
            <span className="anoint-verse-index">{startingNumber + index}</span>
            <div>
              <h3>{verse.reference}</h3>
              <p>{verse.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PrayerContactSection() {
  return (
    <section className="anoint-contact-section">
      <div className="anoint-section-title centered">
        <span className="anoint-icon-box">
          <HeartHandshake />
        </span>
        <h2>ONLINE PRAYER HELP PHONE NUMBER -</h2>
        <p>WhatsApp No.</p>
      </div>

      <ContactNumbers />

      <div className="anoint-contact-secondary">
        <h3>ONLINE PRAYER SUPPORT PHONE NUMBER -</h3>
        <p>WhatsApp No.</p>
      </div>
    </section>
  );
}

export default function AnointingPage() {
  return (
    <main className="anoint-page">
      {/* <section className="anoint-hero">
        <div className="anoint-hero-decoration anoint-decoration-one" />
        <div className="anoint-hero-decoration anoint-decoration-two" />

        <div className="anoint-hero-inner">
          <span className="anoint-hero-label">ANOINTING</span>
          <p className="anoint-ministry-name">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </p>
          <h1>ANOINTING – EMPOWERED AND GUIDED BY THE HOLY SPIRIT</h1>
          <p>
            The Holy Spirit is the precious gift of God to believers in Jesus
            Christ. He is not merely a power or an influence; He is the Spirit
            of God, who teaches, comforts, strengthens, guides and works in the
            lives of God's people.
          </p>
        </div>
      </section> */}
<AnointingHero />
      <section className="anoint-section anoint-introduction">
        <div className="anoint-intro-icon">
          <Cross />
        </div>
        <div className="anoint-intro-content">
          <p>
            Christian life is not meant to be lived through human strength
            alone. We need the presence, wisdom and guidance of the Holy Spirit
            every day. Through Him, believers are strengthened in faith,
            equipped for Christian service, encouraged to live holy lives and
            empowered to share the Gospel of Jesus Christ.
          </p>
          <p>
            The Bible teaches us that the Holy Spirit was given to the Church to
            empower believers to become witnesses of Christ, to build up the
            body of Christ through spiritual gifts and to produce godly
            character in our lives.
          </p>
          <p>
            At <strong>GOD’S FAMILY</strong>, our Anointing Ministry is
            dedicated to praying for people who desire a deeper relationship
            with the Holy Spirit, spiritual renewal, empowerment for ministry
            and guidance in their daily Christian walk.
          </p>
        </div>
      </section>

      <section className="anoint-section anoint-ministry-section">
        <div className="anoint-section-title">
          <span className="anoint-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>
          <h2>OUR ANOINTING MINISTRY</h2>
          <p>
            We offer prayer support and biblical encouragement in four important
            areas:
          </p>
        </div>

        <div className="anoint-ministry-grid">
          {ministryAreas.map((item) => (
            <article className="anoint-ministry-card" key={item.title}>
              <span className="anoint-card-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="anoint-section anoint-reasons-section">
        <div className="anoint-section-title">
          <span className="anoint-icon-box">
            <ShieldCheck />
          </span>
          <h2>WHY DO WE NEED THE HOLY SPIRIT?</h2>
        </div>

        <div className="anoint-reasons-grid">
          {reasons.map((reason, index) => (
            <div className="anoint-reason-card" key={reason}>
              <span>{index + 1}</span>
              <p>{reason}</p>
              <CheckCircle2 />
            </div>
          ))}
        </div>

        <p className="anoint-encouragement">
          Dear brothers and sisters, do not depend only on your own wisdom or
          strength. Seek the Lord through prayer, study His Word and remain
          sensitive to the leading of the Holy Spirit. Allow Him to transform
          your character, guide your decisions and make your life fruitful for
          God's glory.
        </p>
      </section>

      <section className="anoint-desire-section">
        <div className="anoint-desire-icon">
          <HeartHandshake />
        </div>
        <div>
          <h2>OUR PRAYERFUL DESIRE:</h2>
          <p>
            May every believer grow in the knowledge of the Holy Spirit, receive
            strength for Christian living, discover God's purpose and walk
            faithfully in His guidance throughout life.
          </p>
        </div>
      </section>

      <PrayerContactSection />

      <section className="anoint-video-section">
        <div className="anoint-video-content">
          <span className="anoint-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>
          <h2>ANOINTING – EMPOWERED AND GUIDED BY THE HOLY SPIRIT</h2>
          <p>
            The Holy Spirit is the precious gift of God to believers in Jesus
            Christ. He is not merely a power or an influence; He is the Spirit
            of God, who teaches, comforts, strengthens, guides and works in the
            lives of God's people.
          </p>
          <p>
            Christian life is not meant to be lived through human strength
            alone. We need the presence, wisdom and guidance of the Holy Spirit
            every day. Through Him, believers are strengthened in faith,
            equipped for Christian service, encouraged to live holy lives and
            empowered to share the Gospel of Jesus Christ.
          </p>
        </div>
        <VideoGrid videos={firstVideos} />
      </section>

      <section className="anoint-video-section anoint-video-reverse">
        <div className="anoint-video-content">
          <span className="anoint-eyebrow">OUR ANOINTING MINISTRY</span>
          <h2>WHY DO WE NEED THE HOLY SPIRIT?</h2>
          <p>
            The Bible teaches us that the Holy Spirit was given to the Church to
            empower believers to become witnesses of Christ, to build up the
            body of Christ through spiritual gifts and to produce godly
            character in our lives.
          </p>
          <p>
            Dear brothers and sisters, do not depend only on your own wisdom or
            strength. Seek the Lord through prayer, study His Word and remain
            sensitive to the leading of the Holy Spirit. Allow Him to transform
            your character, guide your decisions and make your life fruitful for
            God's glory.
          </p>
        </div>
        <VideoGrid videos={secondVideos} />
      </section>

      <BibleVerses />

      <section className="anoint-prayer-section">
        <div className="anoint-prayer-heading">
          <span className="anoint-icon-box">
            <BookOpen />
          </span>
          <h2>OUR HEARTFELT PRAYER FOR THE ANOINTING OF THE HOLY SPIRIT</h2>
        </div>

        <div className="anoint-prayer-text">
          <p>
            Heavenly Father, our loving God, we come before Your holy presence
            in the precious name of our Lord Jesus Christ.
          </p>
          <p>
            Father, we thank You for the precious gift of the Holy Spirit. We
            pray for every believer who desires a deeper relationship with You
            and a more meaningful Christian life.
          </p>
          <p>
            Holy Spirit, strengthen our faith, renew our hearts and help us
            understand the Word of God. Fill us with wisdom, courage, love and
            spiritual understanding. Teach us to overcome temptation, reject sin
            and live a life that pleases our Heavenly Father.
          </p>
          <p>
            Lord, equip us with spiritual gifts according to Your will. Help us
            use every gift with humility, love and responsibility for the
            building up of Your Church.
          </p>
          <p>
            Guide our families, ministries, decisions and daily activities. May
            we never depend only on our own strength, but continually seek Your
            wisdom and direction.
          </p>
          <p>
            Let our lives bear the fruit of the Holy Spirit and become a
            blessing to others.
          </p>
          <p className="anoint-prayer-amen">
            In the precious name of Jesus Christ, we pray. Amen.
          </p>
        </div>
      </section>

      <section className="anoint-final-contact">
        <div className="anoint-final-contact-inner">
          <h2>ONLINE PRAYER HELP CONTACT NUMBER</h2>
          <p className="anoint-contact-intro">
  For prayer, spiritual guidance and support, please contact us through the numbers below.
</p>

          <div className="anoint-final-contact-grid">
            {contacts.map((number) => (
              <div className="anoint-final-number" key={number}>
                <strong>{number}</strong>

                <div className="anoint-final-actions">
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
      </section>
    </main>
  );
}

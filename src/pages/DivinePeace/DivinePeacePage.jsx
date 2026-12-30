
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  HeartHandshake,
  Phone,
  MessageCircle,
  Heart,
  Brain,
  HandHeart,
  Users,
  ShieldCheck,
  PlayCircle,
  Cross,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import "../../styles/pages/divinePeace/DivinePeacePage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  [
    "DNMjMKSgvDI",
    "UMNehx98cOY",
    "-8_WmkwSNIU",
    "xMK2Kah2jsc",
  ],
  [
    "ZBP2lNEwz0Y",
    "-jK4aaSmF_g",
    "UUp_z2gTu1k",
    "7zlU7euqhWA",
  ],
];

const peaceAreas = [
  {
    icon: ShieldCheck,
    title: "Divine Peace:",
    text: "Discover the peace that comes from God and learn to trust Him through every season of life.",
  },
  {
    icon: Brain,
    title: "Peace of Mind:",
    text: "Bring your worries, fears and unwanted tensions before the Lord and seek His strength, wisdom and comfort. Those experiencing depression or emotional distress deserve compassionate support and appropriate professional care alongside prayer.",
  },
  {
    icon: HandHeart,
    title: "Divine Comfort:",
    text: "Receive encouragement from the promises of God during times of trouble, pain, grief and agony.",
  },
  {
    icon: Users,
    title: "Peace in Family:",
    text: "Seek God's wisdom to build loving, forgiving, respectful and peaceful relationships among family members.",
  },
];

const oldTestament = [
  {
    reference: "Numbers 6:24–26",
    verse: "The LORD bless thee, and keep thee:\nThe LORD make his face shine upon thee, and be gracious unto thee:\nThe LORD lift up his countenance upon thee, and give thee peace.",
  },
  {
    reference: "Psalm 4:8",
    verse: "I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.",
  },
  {
    reference: "Psalm 23:1–2",
    verse: "The LORD is my shepherd; I shall not want.\nHe maketh me to lie down in green pastures: he leadeth me beside the still waters.",
  },
  {
    reference: "Psalm 29:11",
    verse: "The LORD will give strength unto his people; the LORD will bless his people with peace.",
  },
  {
    reference: "Psalm 34:14",
    verse: "Depart from evil, and do good; seek peace, and pursue it.",
  },
  {
    reference: "Psalm 55:22",
    verse: "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
  },
  {
    reference: "Psalm 85:8",
    verse: "I will hear what God the LORD will speak: for he will speak peace unto his people, and to his saints: but let them not turn again to folly.",
  },
  {
    reference: "Psalm 119:165",
    verse: "Great peace have they which love thy law: and nothing shall offend them.",
  },
  {
    reference: "Proverbs 16:7",
    verse: "When a man's ways please the LORD, he maketh even his enemies to be at peace with him.",
  },
  {
    reference: "Isaiah 26:3",
    verse: "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
  },
];

const newTestament = [
  {
    reference: "John 14:27",
    verse: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
  },
  {
    reference: "John 16:33",
    verse: "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
  },
  {
    reference: "Romans 5:1",
    verse: "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:",
  },
  {
    reference: "Romans 8:6",
    verse: "For to be carnally minded is death; but to be spiritually minded is life and peace.",
  },
  {
    reference: "Romans 12:18",
    verse: "If it be possible, as much as lieth in you, live peaceably with all men.",
  },
  {
    reference: "Romans 15:13",
    verse: "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.",
  },
  {
    reference: "Philippians 4:6–7",
    verse: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "Colossians 3:15",
    verse: "And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.",
  },
  {
    reference: "2 Thessalonians 3:16",
    verse: "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.",
  },
  {
    reference: "1 Peter 5:7",
    verse: "Casting all your care upon him; for he careth for you.",
  },
];

const divinePeaceSlides = [
  {
    label: "DIVINE PEACE MINISTRY",
    title: "Experience the Divine Peace of God",
    description:
      "Discover the peace that comes from God and learn to trust Him through every season of life.",
    buttonText: "Explore Divine Peace",
    link: "/divine-peace/divine-peace",
    icon: ShieldCheck,
  },
  {
    label: "PEACE OF MIND",
    title: "Find Peace in Every Situation",
    description:
      "Bring your worries, fears and unwanted tensions before the Lord and seek His strength, wisdom and comfort.",
    buttonText: "Explore Peace of Mind",
    link: "/divine-peace/peace-of-mind",
    icon: Brain,
  },
  {
    label: "DIVINE COMFORT",
    title: "Receive God's Comfort and Strength",
    description:
      "Find encouragement through the promises of God during times of trouble, pain, grief and difficult circumstances.",
    buttonText: "Explore Divine Comfort",
    link: "/divine-peace/divine-comfort",
    icon: HandHeart,
  },
  {
    label: "PEACE IN FAMILY",
    title: "Let God's Peace Fill Your Family",
    description:
      "Seek God's wisdom to build loving, forgiving, respectful and peaceful relationships among family members.",
    buttonText: "Explore Peace in Family",
    link: "/divine-peace/peace-in-family",
    icon: Users,
  },
];


function DivinePeaceHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % divinePeaceSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = divinePeaceSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + divinePeaceSlides.length) % divinePeaceSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % divinePeaceSlides.length);
  };

  return (
    <section className="divine-peace-hero">
      <div className="divine-peace-hero-pattern" />

      <div className="divine-peace-container divine-peace-hero-inner">
        <div className="divine-peace-hero-content" key={activeSlide}>
          <span className="divine-peace-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY
          </span>

          <span className="divine-peace-slide-label">
            <SlideIcon size={18} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="divine-peace-hero-line" />

          <p>{currentSlide.description}</p>

          <Link
            to={currentSlide.link}
            className="divine-peace-hero-button"
          >
            {currentSlide.buttonText}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="divine-peace-hero-controls">
        <button
          type="button"
          className="divine-peace-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="divine-peace-hero-dots">
          {divinePeaceSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`divine-peace-hero-dot ${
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
          className="divine-peace-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}


function PeaceIntroduction() {
  return (
    <section className="divine-peace-section divine-peace-intro">
      <div className="divine-peace-container">
        <div className="divine-peace-section-heading">
          <span>GOD'S PEACE FOR EVERY HEART</span>
          <h2>Experience the Divine Peace of God</h2>
        </div>

        <div className="divine-peace-intro-copy">
          <p>
            The peace of God is one of the most precious blessings that a person
            can experience in life. The world may offer temporary happiness,
            material comforts and worldly security, but only God can give us a
            peace that reaches deep into our hearts and remains with us even
            during difficult circumstances. Divine peace is not simply the
            absence of problems; it is the assurance that God is with us, loves
            us, protects us and will never forsake us.
          </p>

          <p>
            Every human being desires a peaceful life. Yet many people carry
            hidden burdens, family worries, financial difficulties,
            disappointments, fear, loneliness and emotional pain. Some smile
            outwardly while silently struggling within. In such moments, the
            Lord invites us to come to Him, surrender our burdens and receive
            His comfort, strength and peace.
          </p>

          <p>
            Jesus Christ is the Prince of Peace. Through Him, we can experience
            peace with God, peace within our hearts and peace in our
            relationships with others. When we trust the Lord, pray with faith
            and allow His Word to guide our lives, our hearts can remain
            steadfast even when the circumstances around us are uncertain.
          </p>

          <p>
            At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
            believe that prayer, the Word of God and Christian fellowship can
            encourage people and families to seek the Lord and experience His
            peace. Through our prayer support and counselling ministry, we
            desire to stand with those who are facing tension, fear, sorrow,
            family conflicts and other difficult situations. We lovingly invite
            you to share your prayer requests with us. You do not have to carry
            every burden alone.
          </p>
        </div>
      </div>
    </section>
  );
}

function PeaceAreasSection() {
  return (
    <section className="divine-peace-section divine-peace-areas-section">
      <div className="divine-peace-container">
        <div className="divine-peace-section-heading">
          <span>FOUR AREAS OF DIVINE PEACE</span>
          <h2>Four Areas of Divine Peace</h2>
        </div>

        <div className="divine-peace-areas-grid">
          {peaceAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <article className="divine-peace-area-card" key={area.title}>
                <div className="divine-peace-area-top">
                  <span className="divine-peace-area-number">
                    0{index + 1}
                  </span>
                  <div className="divine-peace-area-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>
                </div>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function VideoGrid({ videos }) {
  return (
    <div className="divine-peace-video-grid">
      {videos.map((id, index) => (
        <a
          className="divine-peace-video-card"
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noreferrer"
          key={id}
          aria-label={`Watch Divine Peace video ${index + 1} on YouTube`}
        >
          <img
            src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
            alt={`Divine Peace video ${index + 1}`}
            loading="lazy"
          />
          <span className="divine-peace-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function DivinePeaceVideoSections() {
  return (
    <section className="divine-peace-section divine-peace-video-sections">
      <div className="divine-peace-container">
        <div className="divine-peace-video-row">
          <div className="divine-peace-video-column">
            <VideoGrid videos={videoGroups[0]} />
          </div>
          <div className="divine-peace-video-copy">
            <span className="divine-peace-small-label">
              PRAYER, FAITH AND TRUST
            </span>
            <h2>Four Areas of Divine Peace</h2>
            <p>
              Discover the peace that comes from God and learn to trust Him
              through every season of life.
            </p>
            <p>
              Bring your worries, fears and unwanted tensions before the Lord
              and seek His strength, wisdom and comfort.
            </p>
            <p>
              Receive encouragement from the promises of God during times of
              trouble, pain, grief and agony.
            </p>
            <p>
              Seek God's wisdom to build loving, forgiving, respectful and
              peaceful relationships among family members.
            </p>
          </div>
        </div>

        <div className="divine-peace-video-row divine-peace-video-row-reverse">
          <div className="divine-peace-video-copy">
            <span className="divine-peace-small-label">
              AN INVITATION TO YOU
            </span>
            <h2>An Invitation to You</h2>
            <p>
              Dear friend, if your heart is troubled, if your family is going
              through difficulties, or if you are silently struggling with
              fear, sorrow or anxiety, please do not lose hope. God knows your
              situation, hears your prayers and invites you to draw near to
              Him. Whatever you are facing today, bring it before the Lord. Let
              His Word strengthen your faith, let His love comfort your heart,
              and let His peace guide your life.
            </p>
            <p>
              May your home become a place of love, your heart a place of
              peace, and your life a testimony of God's faithfulness.
            </p>
          </div>
          <div className="divine-peace-video-column">
            <VideoGrid videos={videoGroups[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function DivinePeaceContact({ title }) {
  return (
    <section className="divine-peace-contact-section">
      <div className="divine-peace-container">
        <div className="divine-peace-contact-panel">
          <div className="divine-peace-contact-heading">
            <div className="divine-peace-contact-heading-icon">
              <HeartHandshake size={25} />
            </div>
            <div>
              <h2>{title}</h2>
              <span>WhatsApp No.</span>
            </div>
          </div>

          <div className="divine-peace-contact-list">
            {contacts.map((number) => (
              <div className="divine-peace-contact-item" key={number}>
                <span className="divine-peace-contact-number">{number}</span>
                <div className="divine-peace-contact-actions">
                  <a
                    href={`tel:${number}`}
                    aria-label={`Call ${number}`}
                    title="Call"
                  >
                    <Phone size={17} />
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${number.replace("+", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp ${number}`}
                    title="WhatsApp"
                  >
                    <MessageCircle size={17} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DivinePeaceBibleSection() {
  const [testament, setTestament] = useState("old");
  const verses = testament === "old" ? oldTestament : newTestament;

  return (
    <section className="divine-peace-section divine-peace-bible-section">
      <div className="divine-peace-container">
        <div className="divine-peace-section-heading">
          <span>GOD'S WORD IS OUR PEACE</span>
          <h2>Important Bible Verses About Divine Peace (KJV)</h2>
        </div>

        <div className="divine-peace-bible-tabs">
          <button
            className={testament === "old" ? "active" : ""}
            onClick={() => setTestament("old")}
            type="button"
          >
            Old Testament – 10 Bible Verses
          </button>
          <button
            className={testament === "new" ? "active" : ""}
            onClick={() => setTestament("new")}
            type="button"
          >
            New Testament – 10 Bible Verses
          </button>
        </div>

        <div className="divine-peace-verses-grid">
          {verses.map((item, index) => (
            <article className="divine-peace-verse-card" key={item.reference}>
              <div className="divine-peace-verse-number">
                {testament === "old" ? index + 1 : index + 11}
              </div>
              <div>
                <h3>{item.reference}</h3>
                <p>{item.verse}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DivinePeacePrayerSection() {
  return (
    <section className="divine-peace-prayer-section">
      <div className="divine-peace-container">
        <div className="divine-peace-prayer-card">
          <div className="divine-peace-prayer-icon">
            <Cross size={28} />
          </div>
          <span className="divine-peace-small-label">LET US PRAY TOGETHER</span>
          <h2>A Prayer for Divine Peace</h2>

          <div className="divine-peace-prayer-copy">
            <p>Heavenly Father,</p>

            <p>
              We come before Your holy presence in the precious name of our
              Lord and Saviour Jesus Christ. Thank You for being our loving
              Father, our refuge, our strength and our everlasting source of
              peace.
            </p>

            <p>
              Lord, we pray for every person whose heart is troubled by fear,
              anxiety, sorrow, disappointment, family problems or difficult
              circumstances. Please draw near to them and surround them with
              Your divine love and comfort. Remove every burden that is
              overwhelming their hearts and help them to trust in Your
              promises.
            </p>

            <p>
              Father, grant peace to those who are unable to sleep because of
              their worries. Strengthen those who are emotionally exhausted.
              Comfort those who are grieving, encourage those who feel lonely,
              and guide those who do not know what to do next. Please lead
              those who are experiencing depression or serious emotional
              distress to compassionate and appropriate professional support.
            </p>

            <p>
              Lord Jesus, bring peace into every troubled family. Heal broken
              relationships, remove bitterness and misunderstanding, and teach
              family members to love, forgive, respect and support one another.
              May Your presence fill every home.
            </p>

            <p>
              Holy Spirit, guide us to live according to Your Word. Teach us to
              forgive, to be patient, to trust God and to pursue peace with
              everyone. May Your peace rule in our hearts and remain with us
              through every season of life.
            </p>

            <p>
              We surrender our worries, families, future and circumstances
              into Your loving hands. Let our lives become testimonies of Your
              grace and faithfulness.
            </p>

            <p>
              In the mighty and precious name of our Lord Jesus Christ, we
              pray. <strong>AMEN.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DivinePeacePage() {
  return (
    <main className="divine-peace-page">
      <DivinePeaceHero />
      <PeaceIntroduction />
      <PeaceAreasSection />
      <DivinePeaceContact title="WHATSAPP CONTACT FOR PRAYER -" />
      <DivinePeaceVideoSections />
      <DivinePeaceContact title="MIRACLE PRAYER CONTACT NUMBER -" />
      <DivinePeaceBibleSection />
      <DivinePeaceContact title="HEALING PRAYER CONTACT NUMBER -" />
      <DivinePeacePrayerSection />
      <DivinePeaceContact title="WHATSAPP NUMBER FOR PRAYER -" />
    </main>
  );
}

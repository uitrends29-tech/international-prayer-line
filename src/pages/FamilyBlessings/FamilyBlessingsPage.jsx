
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  BookOpen,
  Heart,
  Cross,
  Users,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  HandHeart,
  ShieldCheck,
  Baby,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import "../../styles/pages/familyBlessings/FamilyBlessingsPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  [
    "Vx2ICBPgLuc",
    "LtrmFQw0Y8o",
    "slo6cKqxfE0",
    "SFw-VQ5ru60",
  ],
  [
    "jeGlWXY0zCM",
    "30zy1YyLwig",
    "z4q8ZMpuOIE",
    "pXrjoOkLhss",
  ],
];

const familyAreas = [
  {
    number: "01",
    title: "Husband and Wife",
    icon: HeartHandshake,
    description:
      "God's guidance for married couples to enjoy love, joy, peace, happiness, faithfulness, unity and mutual respect throughout their married life.",
  },
  {
    number: "02",
    title: "Blessings – Parents",
    icon: UserRound,
    description:
      "God's wisdom, strength, good health and peace for parents, helping them become loving role models for their children through their words, conduct and faith.",
  },
  {
    number: "03",
    title: "Brothers and Sisters",
    icon: Users,
    description:
      "Love, forgiveness, understanding, unity and lifelong support among brothers and sisters.",
  },
  {
    number: "04",
    title: "Job and Business",
    icon: BriefcaseBusiness,
    description:
      "God's wisdom, guidance, opportunities, honesty, growth and stability in employment and business.",
  },
  {
    number: "05",
    title: "Bright Future and Life Partner",
    icon: GraduationCap,
    description:
      "God's guidance for young people in education, career decisions, personal development and the choice of a suitable life partner.",
  },
];

const oldTestament = [
  {
    reference: "Genesis 12:2",
    verse:
      "And I will make of thee a great nation, and I will bless thee, and make thy name great; and thou shalt be a blessing:",
  },
  {
    reference: "Genesis 18:19",
    verse:
      "For I know him, that he will command his children and his household after him, and they shall keep the way of the LORD, to do justice and judgment; that the LORD may bring upon Abraham that which he hath spoken of him.",
  },
  {
    reference: "Deuteronomy 28:6",
    verse:
      "Blessed shalt thou be when thou comest in, and blessed shalt thou be when thou goest out.",
  },
  {
    reference: "Joshua 24:15",
    verse:
      "And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD.",
  },
  {
    reference: "Psalm 1:1–2",
    verse:
      "Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.\nBut his delight is in the law of the LORD; and in his law doth he meditate day and night.",
  },
  {
    reference: "Psalm 112:1–2",
    verse:
      "Praise ye the LORD. Blessed is the man that feareth the LORD, that delighteth greatly in his commandments.\nHis seed shall be mighty upon earth: the generation of the upright shall be blessed.",
  },
  {
    reference: "Psalm 127:3",
    verse:
      "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "Psalm 128:1–2",
    verse:
      "Blessed is every one that feareth the LORD; that walketh in his ways.\nFor thou shalt eat the labour of thine hands: happy shalt thou be, and it shall be well with thee.",
  },
  {
    reference: "Proverbs 3:5–6",
    verse:
      "Trust in the LORD with all thine heart; and lean not unto thine own understanding.\nIn all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Proverbs 10:22",
    verse:
      "The blessing of the LORD, it maketh rich, and he addeth no sorrow with it.",
  },
];

const newTestament = [
  {
    reference: "Matthew 5:9",
    verse:
      "Blessed are the peacemakers: for they shall be called the children of God.",
  },
  {
    reference: "Matthew 6:33",
    verse:
      "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
  },
  {
    reference: "Luke 6:38",
    verse:
      "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
  },
  {
    reference: "John 10:10",
    verse:
      "The thief cometh not, but for to steal, and to kill, and to destroy: I am come that they might have life, and that they might have it more abundantly.",
  },
  {
    reference: "Romans 12:10",
    verse:
      "Be kindly affectioned one to another with brotherly love; in honour preferring one another;",
  },
  {
    reference: "1 Corinthians 13:4–5",
    verse:
      "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,\nDoth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;",
  },
  {
    reference: "Galatians 6:9",
    verse:
      "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
  },
  {
    reference: "Ephesians 4:32",
    verse:
      "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you.",
  },
  {
    reference: "Philippians 4:19",
    verse:
      "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
  {
    reference: "3 John 1:2",
    verse:
      "Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.",
  },
];

const familyBlessingSlides = [
  {
    label: "HUSBAND AND WIFE",
    title: "God's Blessings for Husband and Wife",
    description:
      "Praying for love, joy, peace, faithfulness, unity and mutual respect throughout married life.",
    buttonText: "Explore Husband and Wife",
    link: "/family-blessings/husband-and-wife",
    icon: HeartHandshake,
  },
  {
    label: "BLESSINGS FOR PARENTS",
    title: "God's Wisdom and Strength for Parents",
    description:
      "Praying for good health, wisdom, strength and peace for parents as they guide their children.",
    buttonText: "Explore Parents Blessings",
    link: "/family-blessings/blessings-parents",
    icon: UserRound,
  },
  {
    label: "BROTHERS AND SISTERS",
    title: "Love and Unity Among Brothers and Sisters",
    description:
      "Praying for understanding, forgiveness, unity and lifelong support among brothers and sisters.",
    buttonText: "Explore Brothers and Sisters",
    link: "/family-blessings/brothers-and-sisters",
    icon: Users,
  },
  {
    label: "JOB AND BUSINESS",
    title: "God's Guidance for Job and Business",
    description:
      "Seeking God's wisdom, honest opportunities, growth, stability and success in employment and business.",
    buttonText: "Explore Job and Business",
    link: "/family-blessings/job-and-business",
    icon: BriefcaseBusiness,
  },
  {
    label: "BRIGHT FUTURE AND LIFE PARTNER",
    title: "A Bright Future Guided by God",
    description:
      "Praying for education, career decisions, personal development and the choice of a suitable life partner.",
    buttonText: "Explore Bright Future",
    link: "/family-blessings/bright-future-and-life-partner",
    icon: GraduationCap,
  },
  {
    label: "MIRACLE OF GOD",
    title: "Believe in the Miracle-Working Power of God",
    description:
      "Bring your family needs and difficult circumstances before the Lord in faith and prayer.",
    buttonText: "Explore Miracle of God",
    link: "/family-blessings/miracle-of-god",
    icon: ShieldCheck,
  },
];

function FamilyBlessingsHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(
        (prev) => (prev + 1) % familyBlessingSlides.length
      );
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = familyBlessingSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + familyBlessingSlides.length) %
        familyBlessingSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide(
      (prev) => (prev + 1) % familyBlessingSlides.length
    );
  };

  return (
    <section className="fb-hero">
      <div className="fb-hero-pattern" />

      <div className="fb-hero-inner">
        <div className="fb-hero-content" key={activeSlide}>
          <span className="fb-hero-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY
          </span>

          <span className="fb-hero-label">
            <SlideIcon size={18} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="fb-hero-divider">
            <span />
            <Heart size={21} />
            <span />
          </div>

          <p>{currentSlide.description}</p>

          <Link
            to={currentSlide.link}
            className="fb-hero-button"
          >
            {currentSlide.buttonText}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="fb-hero-controls">
        <button
          type="button"
          className="fb-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="fb-hero-dots">
          {familyBlessingSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`fb-hero-dot ${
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
          className="fb-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}


function VideoGrid({ videos, label }) {
  return (
    <div className="fb-video-grid" aria-label={label}>
      {videos.map((video, index) => (
        <div className="fb-video-card" key={video}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}`}
            title={`${label} video ${index + 1}`}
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

function ContactPanel({ title }) {
  return (
    <section className="fb-contact-panel">
      <div className="fb-contact-heading">
        <span className="fb-contact-icon">
          <HeartHandshake size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <p className="fb-contact-subtitle">WhatsApp No.</p>

      <div className="fb-contact-list">
        {contacts.map((number) => (
          <div className="fb-contact-item" key={number}>
            <span className="fb-contact-number">{number}</span>

            <div className="fb-contact-actions">
              <a
                className="fb-action fb-call"
                href={`tel:${number}`}
                aria-label={`Call ${number}`}
              >
                <Phone size={15} />
                <span>Call</span>
              </a>

              <a
                className="fb-action fb-whatsapp"
                href={`https://wa.me/${number.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FamilyAreas() {
  return (
    <section className="fb-areas-section">
      <div className="fb-section-heading">
        <span className="fb-heading-icon">
          <HeartHandshake size={23} />
        </span>
        <h2>Five Areas of Family Blessings</h2>
      </div>

      <div className="fb-areas-grid">
        {familyAreas.map((area) => {
          const Icon = area.icon;

          return (
            <article className="fb-area-card" key={area.number}>
              <div className="fb-area-top">
                <span className="fb-area-number">{area.number}</span>
                <span className="fb-area-icon">
                  <Icon size={24} />
                </span>
              </div>

              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <span className="fb-area-accent" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function BibleVerses() {
  const [activeTab, setActiveTab] = useState("old");
  const verses = activeTab === "old" ? oldTestament : newTestament;

  return (
    <section className="fb-bible-section">
      <div className="fb-section-heading">
        <span className="fb-heading-icon">
          <BookOpen size={23} />
        </span>
        <h2>20 Important Bible Verses About Family Blessings (KJV)</h2>
      </div>

      <div className="fb-bible-tabs" role="tablist">
        <button
          type="button"
          className={activeTab === "old" ? "active" : ""}
          onClick={() => setActiveTab("old")}
          role="tab"
          aria-selected={activeTab === "old"}
        >
          Old Testament – 10 Bible Verses
        </button>

        <button
          type="button"
          className={activeTab === "new" ? "active" : ""}
          onClick={() => setActiveTab("new")}
          role="tab"
          aria-selected={activeTab === "new"}
        >
          New Testament – 10 Bible Verses
        </button>
      </div>

      <div className="fb-verses-grid">
        {verses.map((item, index) => (
          <article className="fb-verse-card" key={item.reference}>
            <div className="fb-verse-number">
              {activeTab === "old" ? index + 1 : index + 11}
            </div>

            <div className="fb-verse-content">
              <h3>{item.reference}</h3>
              <p>“{item.verse}”</p>
            </div>

            <Cross className="fb-verse-cross" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
}

function FamilyBlessingsPrayer() {
  return (
    <section className="fb-prayer-section">
      <div className="fb-prayer-icon">
        <Heart size={25} />
      </div>

      <div className="fb-prayer-content">
        <h2>A Prayer for Family Blessings</h2>

        <div className="fb-prayer-text">
          <p>Heavenly Father,</p>

          <p>
            We thank You for the precious gift of family. We come before You
            in the mighty name of our Lord Jesus Christ, asking for Your
            blessings upon every family represented by this ministry.
          </p>

          <p>
            Lord, bless husbands and wives with love, faithfulness, patience
            and understanding. Strengthen their marriage and help them to
            support one another through every season of life. Bless parents
            with wisdom, good health and strength to guide their children in
            the right path. Help them to become good examples through their
            words, actions and faith.
          </p>

          <p>
            Father, bless brothers and sisters with unity, forgiveness and
            genuine affection. Remove bitterness, jealousy and unnecessary
            conflicts. Help them to stand together and encourage one another.
          </p>

          <p>
            Lord, guide those who are seeking employment and those who are
            managing businesses. Give them wisdom, honest opportunities,
            diligence and stability. Bless young people with good education,
            meaningful careers and wise decisions about their future and
            life partners.
          </p>

          <p>
            Protect families from destructive habits, violence, dishonesty
            and division. Provide for those who are struggling and comfort
            those who are passing through difficult circumstances. Teach
            every family member to put You first and to practise love,
            kindness and forgiveness.
          </p>

          <p>
            May every home be filled with prayer, peace, joy and gratitude.
            Let our families become testimonies of Your goodness and
            faithfulness.
          </p>

          <p>
            In the precious name of Jesus Christ, we pray.{" "}
            <strong>AMEN.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function FamilyBlessingsPage() {
  return (
    <main className="fb-page">
      <FamilyBlessingsHero />

      <section className="fb-intro-section">
        <div className="fb-intro-copy">
          <p>
            Family is one of the precious gifts given by God. A loving and
            united family provide encouragement, protection, comfort,
            guidance and a sense of belonging. It is a place where people
            learn to love, forgive, share, respect one another and grow
            together. When family members place God at the centre of their
            lives, they can build their relationships upon faith, prayer,
            honesty and the teachings of the Holy Bible.
          </p>

          <p>
            Every family desires joy, peace, happiness, good health, unity,
            financial stability, success and a bright future for its members.
            Husbands and wives desire a blessed married life. Parents desire
            to raise responsible and God-fearing children. Brothers and
            sisters desire to live in love and unity. Young people seek good
            education, a successful career and a suitable life partner.
            Employees and business owners desire wisdom, opportunities,
            growth and stability in their work.
          </p>

          <p>
            However, families may also face difficult seasons. Marital
            misunderstandings, financial struggles, unemployment, business
            challenges, family disagreements, educational pressures and
            uncertainty about the future can bring anxiety and discouragement.
            During such times, we must remember that God cares about every
            area of our lives. He invites us to seek His wisdom, trust His
            promises and walk according to His Word.
          </p>

          <p>
            The blessings of God are not limited to material prosperity.
            They also include spiritual growth, good character, wisdom,
            contentment, love, forgiveness, healthy relationships and the
            strength to overcome difficulties. A truly blessed family is one
            in which every member learns to honour God and care for one
            another.
          </p>

          <p>
            At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
            desire to pray for families and encourage them through the Word
            of God. We believe that prayer, faith, biblical guidance and
            mutual love can help family members face challenges with hope
            and courage.
          </p>
        </div>
      </section>

      <FamilyAreas />

      <section className="fb-video-section">
        <div className="fb-video-layout">
          <div className="fb-video-side">
            <div className="fb-video-heading">
              <PlayCircle size={23} />
              <h2>YouTube Links</h2>
            </div>

            <VideoGrid
              videos={videoGroups[0]}
              label="First video group"
            />
          </div>

          <div className="fb-video-copy">
            <div className="fb-copy-icon">
              <HeartHandshake size={24} />
            </div>

            <h2>An Invitation to Every Family</h2>

            <p>
              Dear friend, whatever your family situation may be today,
              never lose hope. Pray for your husband or wife, your parents,
              your children, your brothers and sisters, and every member of
              your household. Make your home a place where God's love is
              expressed through kindness, patience, forgiveness and respect.
            </p>

            <p>
              If your family is facing difficulties, we warmly invite you to
              share your prayer requests with{" "}
              <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>. We
              will be glad to stand with you in prayer and encourage you
              through the promises of God's Word.
            </p>

            <p>
              May the Lord bless your family with spiritual strength, good
              health, peace, wisdom, unity, provision and a future filled
              with hope.
            </p>
          </div>
        </div>

        <div className="fb-video-layout fb-video-layout-second">
          <div className="fb-video-copy fb-video-invitation">
            <div className="fb-copy-icon">
              <ShieldCheck size={24} />
            </div>

            <h2>Five Areas of Family Blessings</h2>

            <p>
              God's guidance and blessings for husbands and wives, parents,
              brothers and sisters, employment and business, and young
              people's bright future and life partner.
            </p>

            <p>
              Build family relationships upon faith, prayer, honesty and the
              teachings of the Holy Bible.
            </p>
          </div>

          <div className="fb-video-side">
            <div className="fb-video-heading">
              <PlayCircle size={23} />
              <h2>YouTube Links</h2>
            </div>

            <VideoGrid
              videos={videoGroups[1]}
              label="Second video group"
            />
          </div>
        </div>
      </section>

      <section className="fb-contact-section">
        <ContactPanel title="PRAYER FOR DELIVERANCE -" />
        <ContactPanel title="PRAYER FOR MIRACLE -" />
      </section>

      <BibleVerses />

      <FamilyBlessingsPrayer />
    </main>
  );
}

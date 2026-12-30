
import { useState, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  Play,
  BookOpen,
  Heart,
  Baby,
  ShieldCheck,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/babyBlessing/BabyBlessingPage.css";

const videos = [
  "zoMrP-YnU_s",
  "v5Y69n0nLcY",
  "lkI7rg8-M6U",
  "eXXKpUl-zj8",
  "bP569Aip0BU",
  "fRWbHADrX1A",
  "X3YgVXWbhXk",
  "8c4QMqbdoxQ",
];

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const oldVerses = [
  {
    reference: "Genesis 1:28",
    text: "And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.",
  },
  {
    reference: "Genesis 33:5",
    text: "And he lifted up his eyes, and saw the women and the children; and said, Who are those with thee? And he said, The children which God hath graciously given thy servant.",
  },
  {
    reference: "Genesis 48:9",
    text: "And Joseph said unto his father, They are my sons, whom God hath given me in this place. And he said, Bring them, I pray thee, unto me, and I will bless them.",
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
    reference: "Psalm 22:9",
    text: "But thou art he that took me out of the womb: thou didst make me hope when I was upon my mother's breasts.",
  },
  {
    reference: "Psalm 100:3",
    text: "Know ye that the LORD he is God: it is he that hath made us, and not we ourselves; we are his people, and the sheep of his pasture.",
  },
  {
    reference: "Psalm 113:9",
    text: "He maketh the barren woman to keep house, and to be a joyful mother of children. Praise ye the LORD.",
  },
  {
    reference: "Psalm 127:3",
    text: "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "Isaiah 44:3",
    text: "For I will pour water upon him that is thirsty, and floods upon the dry ground: I will pour my spirit upon thy seed, and my blessing upon thine offspring:",
  },
];

const newVerses = [
  {
    reference: "Matthew 18:10",
    text: "Take heed that ye despise not one of these little ones; for I say unto you, That in heaven their angels do always behold the face of my Father which is in heaven.",
  },
  {
    reference: "Matthew 19:14",
    text: "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
  },
  {
    reference: "Mark 10:16",
    text: "And he took them up in his arms, put his hands upon them, and blessed them.",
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
    reference: "Luke 2:40",
    text: "And the child grew, and waxed strong in spirit, filled with wisdom: and the grace of God was upon him.",
  },
  {
    reference: "John 16:21",
    text: "A woman when she is in travail hath sorrow, because her hour is come: but as soon as she is delivered of the child, she remembereth no more the anguish, for joy that a man is born into the world.",
  },
  {
    reference: "Acts 2:39",
    text: "For the promise is unto you, and to your children, and to all that are afar off, even as many as the Lord our God shall call.",
  },
  {
    reference: "Galatians 3:26",
    text: "For ye are all the children of God by faith in Christ Jesus.",
  },
  {
    reference: "James 1:17",
    text: "Every good gift and every perfect gift is from above, and cometh down from the Father of lights, with whom is no variableness, neither shadow of turning.",
  },
];

const ministryNeeds = [
  "Couples who desire to conceive a child.",
  "Families waiting for the blessing of parenthood.",
  "Expectant mothers and unborn babies.",
  "Safe delivery and the health of mother and child.",
  "Children’s good health, education and protection.",
  "Children to grow in wisdom, obedience and the fear of the Lord.",
  "Parents to receive God's wisdom, patience and strength.",
];

const babyBlessingSlides = [
  {
    label: "BABY BLESSING MINISTRY",
    title: "Gift of Child",
    description:
      "Join us in prayer as we encourage couples longing for the precious gift of a child, with faith, hope and God's strength.",
    buttonText: "Explore Gift of Child",
    link: "/baby-blessing/gift-of-child",
    icon: Baby,
  },
  {
    label: "CHILDREN BLESSING",
    title: "Children Are a Precious Gift from God",
    description:
      "Praying for children's health, protection, education, spiritual growth and a life guided by the Word of God.",
    buttonText: "Explore Children Blessing",
    link: "/baby-blessing/children-blessing",
    icon: Heart,
  },
  {
    label: "TESTIMONIES OF GOD'S GRACE",
    title: "Baby Blessings Testimonies",
    description:
      "Read and share testimonies of faith, prayer, hope and gratitude from families experiencing God's love and comfort.",
    buttonText: "View Testimonies",
    link: "/baby-blessing/baby-blessings-testimonies",
    icon: ShieldCheck,
  },
];

function BabyBlessingHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(
        (prev) => (prev + 1) % babyBlessingSlides.length
      );
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = babyBlessingSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + babyBlessingSlides.length) %
        babyBlessingSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide(
      (prev) => (prev + 1) % babyBlessingSlides.length
    );
  };

  return (
    <section className="bb-hero">
      {/* DECORATIVE CIRCLES */}
      <div className="bb-hero-decoration bb-hero-decoration-one" />
      <div className="bb-hero-decoration bb-hero-decoration-two" />

      {/* LEFT SIDE CONTENT */}
      <div className="bb-hero-inner">
        <div className="bb-hero-content" key={activeSlide}>
          <span className="bb-kicker">
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY
          </span>

          <span className="bb-hero-label">
            <SlideIcon size={17} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="bb-hero-rule" />

          <p>{currentSlide.description}</p>

          <Link
            to={currentSlide.link}
            className="bb-hero-button"
          >
            {currentSlide.buttonText}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* BOTTOM-RIGHT SLIDER CONTROLS */}
      <div className="bb-hero-controls">
        <button
          type="button"
          className="bb-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="bb-hero-dots">
          {babyBlessingSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`bb-hero-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                activeSlide === index ? "true" : undefined
              }
            />
          ))}
        </div>

        <button
          type="button"
          className="bb-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}

function VideoGrid({ ids }) {
  return (
    <div className="bb-video-grid">
      {ids.map((id) => (
        <a
          className="bb-video"
          href={`https://youtu.be/${id}`}
          target="_blank"
          rel="noreferrer"
          key={id}
          aria-label="Watch Baby Blessing ministry video"
        >
          <img
            src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
            alt="Baby Blessing ministry video thumbnail"
            loading="lazy"
          />

          <span className="bb-play">
            <Play size={22} fill="currentColor" />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactBlock() {
  return (
    <section className="bb-section bb-contact-section">
      <div className="bb-section-heading">
        <span>WE ARE HERE TO PRAY WITH YOU</span>
        <h2>Emergency Prayer Support</h2>
      </div>

      <div className="bb-contact-headings">
        <h3>
          EMERGENCY PAYER HELP -
          <span>WhatsApp No.</span>
        </h3>

        <h3>
          EMERGENCY PAYER SUPPORT -
          <span>WhatsApp No.</span>
        </h3>
      </div>

      <div className="bb-contact-grid">
        {contacts.map((number) => (
          <article className="bb-contact-card" key={number}>
            <strong>
              <Phone size={17} />
              {number}
            </strong>

            <div className="bb-contact-actions">
              <a href={`tel:${number}`}>
                <Phone size={15} />
                Call
              </a>

              <a
                href={`https://wa.me/${number.slice(1)}`}
                target="_blank"
                rel="noreferrer"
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

function BibleSection() {
  const [testament, setTestament] = useState("old");

  const verses = testament === "old" ? oldVerses : newVerses;
  const start = testament === "old" ? 1 : 11;

  return (
    <section className="bb-section bb-bible-section">
      <div className="bb-section-heading">
        <span>WORDS OF PROMISE AND ENCOURAGEMENT</span>
        <h2>HOLY BIBLE VERSES – KJV</h2>
      </div>

      <div className="bb-tabs">
        <button
          type="button"
          className={testament === "old" ? "active" : ""}
          onClick={() => setTestament("old")}
        >
          Old Testament – 10 Verses
        </button>

        <button
          type="button"
          className={testament === "new" ? "active" : ""}
          onClick={() => setTestament("new")}
        >
          New Testament – 10 Verses
        </button>
      </div>

      <div className="bb-verse-grid">
        {verses.map((verse, index) => (
          <article className="bb-verse-card" key={verse.reference}>
            <span className="bb-verse-number">
              {start + index}
            </span>

            <div>
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function BabyBlessingPage() {
  return (
    <main className="bb-page">
      {/* HERO */}
      <BabyBlessingHero />

      <div className="bb-container">
        {/* INTRODUCTION */}
        <section className="bb-opening">
          <div className="bb-opening-mark">
            <Heart size={23} />
          </div>

          <div className="bb-opening-copy">
            <p>
              Children are a precious blessing and a wonderful gift from our
              Heavenly Father. Every child is valuable in the sight of God,
              and every family deserves love, compassion, encouragement and
              prayer.
            </p>

            <p>
              At GOD’S FAMILY, we believe that God understands the deepest
              desires of every heart. We especially remember couples who are
              longing to conceive a child, families who are waiting for the
              blessing of a baby, expectant mothers, and parents who desire
              God's protection and guidance for their children.
            </p>
          </div>
        </section>

        {/* FIRST VIDEO GROUP - VIDEOS LEFT, CONTENT RIGHT */}
        <section className="bb-video-feature">
          <VideoGrid ids={videos.slice(0, 4)} />

          <div className="bb-feature-copy">
            <span className="bb-side-label">
              <BookOpen size={16} />
              BABY BLESSING MINISTRY
            </span>

            <p>
              The journey towards parenthood can sometimes bring tears,
              waiting, uncertainty and emotional struggles. During such
              difficult moments, we encourage couples to remain hopeful,
              support one another and seek God's strength through prayer.
              We do not promise a particular outcome or timetable, but we
              believe that God hears our prayers and gives comfort, courage
              and peace.
            </p>

            <p>
              <strong>
                By the grace of GOD and through the daily prayer and fasting
                hundreds of married couples received GIFT OF CHILD/BABY
                BLESSING, and every month 2-3 families GIFT OF CHILD/BABY
                BLESSING. So, right now contact with us and be blessed if you
                are longing for GIFT OF CHILD/BABY BLESSING.
              </strong>
            </p>
          </div>
        </section>

        {/* PRAYER MINISTRY */}
        <section className="bb-ministry-section">
          <div className="bb-section-heading bb-left-heading">
            <span>OUR PRAYER AND CARE</span>
            <h2>
              Our Baby Blessing Ministry is dedicated to praying for:
            </h2>
          </div>

          <div className="bb-needs-grid">
            {ministryNeeds.map((item, index) => (
              <article className="bb-need-card" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECOND VIDEO GROUP - CONTENT LEFT, VIDEOS RIGHT */}
        <section className="bb-video-feature bb-video-feature-reverse">
          <div className="bb-feature-copy">
            <p>
              We also encourage families to seek appropriate medical advice
              and care whenever needed. Prayer and responsible medical care
              can go together.
            </p>

            <p>
              Dear parents and couples, never lose hope or feel that you are
              forgotten. Bring your desires, worries and thanksgiving before
              the Lord. May your home be filled with faith, love, peace and
              the joy of God's presence.
            </p>
          </div>

          <VideoGrid ids={videos.slice(4, 8)} />
        </section>

        {/* PRAYERFUL DESIRE */}
        <section className="bb-desire">
          <div className="bb-desire-icon">
            <ShieldCheck size={28} />
          </div>

          <div>
            <h2>OUR PRAYERFUL DESIRE:</h2>

            <p>
              May every family experience God's comfort, every child be
              surrounded by love and care, and every parent be strengthened
              to raise children according to the Word of God.
            </p>
          </div>
        </section>

        <ContactBlock />

        <BibleSection />
      </div>
    </main>
  );
}

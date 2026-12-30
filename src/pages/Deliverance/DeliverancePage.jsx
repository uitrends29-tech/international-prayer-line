
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  HeartHandshake,
  Cross,
  BookOpen,
  Phone,
  MessageCircle,
  PlayCircle,
  Sparkles,
  HandHeart,
  Sun,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/pages/deliverance/DeliverancePage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "U6kElNtu1_g",
  "ngKdyQrVgNA",
  "hjai4XCND6o",
  "8IXCOcl8MQ0",
];

const secondVideos = [
  "esmIwZKjKfs",
  "1bI_4YjH_tQ",
  "xW6ml4boIIo",
  "8jsU-nlbjok",
];

const oldTestamentVerses = [
  {
    reference: "Psalm 18:2",
    text: "The LORD is my rock, and my fortress, and my deliverer; my God, my strength, in whom I will trust; my buckler, and the horn of my salvation, and my high tower.",
  },
  {
    reference: "Psalm 27:1",
    text: "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
  },
  {
    reference: "Psalm 34:4",
    text: "I sought the LORD, and he heard me, and delivered me from all my fears.",
  },
  {
    reference: "Psalm 34:17",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Psalm 50:15",
    text: "And call upon me in the day of trouble: I will deliver thee, and thou shalt glorify me.",
  },
  {
    reference: "Psalm 91:2",
    text: "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
  },
  {
    reference: "Psalm 107:6",
    text: "Then they cried unto the LORD in their trouble, and he delivered them out of their distresses.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Isaiah 54:17",
    text: "No weapon that is formed against thee shall prosper; and every tongue that shall rise against thee in judgment thou shalt condemn. This is the heritage of the servants of the LORD, and their righteousness is of me, saith the LORD.",
  },
  {
    reference: "Micah 7:8",
    text: "Rejoice not against me, O mine enemy: when I fall, I shall arise; when I sit in darkness, the LORD shall be a light unto me.",
  },
];

const newTestamentVerses = [
  {
    reference: "John 8:32",
    text: "And ye shall know the truth, and the truth shall make you free.",
  },
  {
    reference: "John 8:36",
    text: "If the Son therefore shall make you free, ye shall be free indeed.",
  },
  {
    reference: "Romans 6:14",
    text: "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
  },
  {
    reference: "Romans 8:1",
    text: "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.",
  },
  {
    reference: "Romans 8:37",
    text: "Nay, in all these things we are more than conquerors through him that loved us.",
  },
  {
    reference: "2 Corinthians 3:17",
    text: "Now the Lord is that Spirit: and where the Spirit of the Lord is, there is liberty.",
  },
  {
    reference: "Galatians 5:1",
    text: "Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.",
  },
  {
    reference: "Colossians 1:13",
    text: "Who hath delivered us from the power of darkness, and hath translated us into the kingdom of his dear Son:",
  },
  {
    reference: "2 Timothy 1:7",
    text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
  },
  {
    reference: "1 John 4:4",
    text: "Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="deliverance-video-grid">
      {videos.map((video, index) => (
        <a
          className="deliverance-video-card"
          href={`https://youtu.be/${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch deliverance ministry video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Deliverance ministry video ${index + 1}`}
            loading="lazy"
          />
          <span className="deliverance-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="deliverance-contact-numbers">
      {contacts.map((number) => (
        <div className="deliverance-contact-number" key={number}>
          <span>{number}</span>
          <div className="deliverance-contact-actions">
            <a href={`tel:${number}`} aria-label={`Call ${number}`}>
              <Phone size={16} />
              <span>Call</span>
            </a>
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp ${number}`}
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function VerseList({ verses, startNumber = 1 }) {
  return (
    <div className="deliverance-verses-grid">
      {verses.map((verse, index) => (
        <article className="deliverance-verse-card" key={verse.reference}>
          <span className="deliverance-verse-number">
            {startNumber + index}
          </span>
          <div>
            <h4>{verse.reference}</h4>
            <p>“{verse.text}”</p>
          </div>
        </article>
      ))}
    </div>
  );
}

const deliveranceSlides = [
  {
    label: "DELIVERANCE FROM SINS",
    title: "Find Freedom Through Jesus Christ",
    description:
      "Prayer and biblical encouragement for those seeking freedom from sinful habits and a transformed life through Jesus Christ.",
    buttonText: "Explore Deliverance From Sins",
    link: "/deliverance/deliverance-from-sins",
    icon: HeartHandshake,
  },
  {
    label: "DELIVERANCE FROM WITCHCRAFT",
    title: "Place Your Faith and Trust in God",
    description:
      "Prayer and biblical guidance for people troubled by fear of witchcraft, occult practices and superstitious beliefs.",
    buttonText: "Explore Deliverance From Witchcraft",
    link: "/deliverance/from-witchcraft",
    icon: ShieldCheck,
  },
  {
    label: "FREEDOM FROM BONDAGES",
    title: "Stand Firm in the Truth of God's Word",
    description:
      "Prayer and encouragement for people experiencing spiritual fear, temptation, deception and discouragement.",
    buttonText: "Explore Freedom From Bondages",
    link: "/deliverance/from-bondages-of-devil",
    icon: Cross,
  },
  {
    label: "PRAYER AND EMOTIONAL SUPPORT",
    title: "You Are Not Alone",
    description:
      "Prayerful care and compassionate support for people experiencing loneliness, despair and emotional struggles.",
    buttonText: "Explore Prayer and Support",
    link: "/deliverance/from-loneliness-and-suicidal-spirit",
    icon: HeartHandshake,
  },
];

function DeliveranceHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % deliveranceSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = deliveranceSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + deliveranceSlides.length) % deliveranceSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % deliveranceSlides.length);
  };

  return (
    <section className="deliverance-hero">
      <div className="deliverance-hero-decoration deliverance-decoration-one" />
      <div className="deliverance-hero-decoration deliverance-decoration-two" />

      <div className="deliverance-container deliverance-hero-inner">
        <div className="deliverance-hero-content" key={activeSlide}>
          <span className="deliverance-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <span className="deliverance-slide-category">
            <SlideIcon size={18} />
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="deliverance-hero-line" />

          <p>{currentSlide.description}</p>

          <Link
            to={currentSlide.link}
            className="deliverance-hero-link"
          >
            {currentSlide.buttonText}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="deliverance-hero-controls">
        <button
          type="button"
          className="deliverance-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="deliverance-hero-dots">
          {deliveranceSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`deliverance-hero-dot ${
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
          className="deliverance-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}


export default function DeliverancePage() {
  const [activeTestament, setActiveTestament] = useState("old");

  return (
    <main className="deliverance-page">
      {/* HERO */}
      <DeliveranceHero />

      <div className="deliverance-container">
        {/* INTRODUCTION */}
        <section className="deliverance-intro deliverance-section">
          <div className="deliverance-intro-icon">
            <Cross size={35} />
          </div>

          <div className="deliverance-intro-content">
            <span className="deliverance-section-label">
              FREEDOM AND RESTORATION
            </span>

            <p>
              Many people experience different kinds of struggles that affect
              their relationship with God, their families and their daily
              lives. Some are trapped in sinful habits, destructive behaviour,
              addictions or unhealthy relationships. Others experience fear,
              confusion, spiritual distress or anxiety connected with
              witchcraft, occult practices and superstitious beliefs. Many
              also struggle with deception, temptation and discouragement.
            </p>

            <p>
              The Bible teaches that Jesus Christ came to save people from sin
              and give them a new life. Through repentance, faith in Christ
              and the transforming work of the Holy Spirit, a person can begin
              a journey of spiritual freedom and restoration.
            </p>

            <p>
              At <strong>GOD’S FAMILY</strong>, our Deliverance Ministry is
              dedicated to praying for people who desire freedom from sinful
              habits, occult practices, spiritual fear and every influence
              that draws them away from God.
            </p>
          </div>
        </section>

        {/* MINISTRY */}
        <section
          className="deliverance-section deliverance-ministry"
          id="deliverance-ministry"
        >
          <div className="deliverance-section-heading">
            <span className="deliverance-section-label">
              PRAYER, FAITH AND SPIRITUAL RESTORATION
            </span>
            <h2>OUR DELIVERANCE MINISTRY</h2>
            <div className="deliverance-heading-line" />
          </div>

          <p className="deliverance-section-intro">
            We provide prayer support and biblical encouragement in three
            important areas:
          </p>

          <div className="deliverance-ministry-grid">
            <article className="deliverance-ministry-card">
              <div className="deliverance-card-icon">
                <HeartHandshake size={28} />
              </div>
              <span className="deliverance-card-number">01</span>
              <h3>Deliverance From Sins</h3>
              <p>
                Prayer and biblical guidance for people struggling with sinful
                habits, addictions, dishonesty, anger, hatred, unforgiveness,
                sexual immorality, pride, greed and other destructive
                behaviour. We encourage repentance, forgiveness, self-control
                and a transformed life through Jesus Christ.
              </p>
            </article>

            <article className="deliverance-ministry-card">
              <div className="deliverance-card-icon">
                <ShieldCheck size={28} />
              </div>
              <span className="deliverance-card-number">02</span>
              <h3>Deliverance From Witchcraft</h3>
              <p>
                Prayer and biblical guidance for people who are afraid of
                witchcraft, black magic, sorcery, divination, occult practices
                and superstitious beliefs. We encourage people to reject such
                practices, turn towards God and find their confidence in
                Jesus Christ.
              </p>
            </article>

            <article className="deliverance-ministry-card">
              <div className="deliverance-card-icon">
                <Cross size={28} />
              </div>
              <span className="deliverance-card-number">03</span>
              <h3>Deliverance From Bondages of the Devil</h3>
              <p>
                Prayer for people experiencing spiritual fear, temptation,
                deception, oppression and discouragement. We encourage them
                to stand firm in God's Word, put on the whole armour of God
                and trust in the victory of Jesus Christ.
              </p>
            </article>
          </div>
        </section>

        {/* BELIEF */}
        <section className="deliverance-belief deliverance-section">
          <div className="deliverance-belief-icon">
            <BookOpen size={34} />
          </div>

          <div className="deliverance-belief-content">
            <span className="deliverance-section-label">
              OUR FAITH AND COMMITMENT
            </span>
            <h2>OUR BELIEF IN THE POWER OF JESUS CHRIST</h2>

            <p>
              We believe that deliverance begins with turning to Jesus Christ,
              accepting His salvation and allowing His Word to transform our
              lives. We do not encourage hatred, violence, intimidation,
              accusations against others or harmful rituals. No person should
              be blamed or threatened on the basis of suspected witchcraft or
              spiritual activity.
            </p>

            <p>
              We also recognise that some experiences involving fear,
              disturbing thoughts, sleeplessness or emotional distress may
              require medical or mental health support. Seeking qualified
              professional care is not a lack of faith.
            </p>

            <p>
              Dear friends, you do not have to remain trapped in fear, guilt
              or destructive habits. Come to Jesus Christ with a sincere
              heart. Seek His forgiveness, receive His grace and walk daily
              in His truth.
            </p>
          </div>
        </section>

        {/* PRAYERFUL DESIRE */}
        <section className="deliverance-desire">
          <div className="deliverance-desire-icon">
            <Sparkles size={27} />
          </div>
          <div>
            <h2>OUR PRAYERFUL DESIRE:</h2>
            <p>
              May every person experience the saving grace of Jesus Christ,
              freedom from destructive habits, courage to reject darkness,
              renewed faith and the joy of living a life that honours God.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section className="deliverance-contact-section deliverance-section">
          <div className="deliverance-section-heading">
            <span className="deliverance-section-label">
              WE ARE HERE TO PRAY WITH YOU
            </span>
            <h2>CONNECT WITH US THROUGH PRAYER</h2>
            <div className="deliverance-heading-line" />
          </div>

          <div className="deliverance-contact-heading">
            <h3>SUBMIT YOUR ONLINE PRAYER REQUEST -</h3>
            <span>WhatsApp No.</span>
          </div>

          <ContactNumbers />

          <div className="deliverance-contact-heading deliverance-second-contact-heading">
            <h3>SHARE YOUR ONLINE PRAYER REQUEST -</h3>
            <span>WhatsApp No.</span>
          </div>
        </section>

        {/* FIRST VIDEO GROUP: VIDEOS LEFT, ORIGINAL TEXT RIGHT */}
        <section className="deliverance-video-section deliverance-section">
          <div className="deliverance-video-layout">
            <div className="deliverance-video-column">
              <div className="deliverance-video-heading">
                <PlayCircle size={23} />
                <h2>DELIVERANCE MINISTRY VIDEOS</h2>
              </div>
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="deliverance-video-text">
              <span className="deliverance-section-label">
                FREEDOM THROUGH JESUS CHRIST
              </span>
              <p>
                The love, mercy and saving power of our Lord Jesus Christ
                bring hope to everyone who desires freedom from sin, spiritual
                oppression, fear and the burdens of life. God calls every
                person to turn away from darkness and walk in the light of
                His truth.
              </p>
              <p>
                The Bible teaches that Jesus Christ came to save people from
                sin and give them a new life. Through repentance, faith in
                Christ and the transforming work of the Holy Spirit, a person
                can begin a journey of spiritual freedom and restoration.
              </p>
            </div>
          </div>
        </section>

        {/* SECOND VIDEO GROUP: ORIGINAL TEXT LEFT, VIDEOS RIGHT */}
        <section className="deliverance-video-section deliverance-section">
          <div className="deliverance-video-layout deliverance-video-layout-reverse">
            <div className="deliverance-video-text">
              <span className="deliverance-section-label">
                OUR DELIVERANCE MINISTRY
              </span>
              <p>
                At <strong>GOD’S FAMILY</strong>, our Deliverance Ministry is
                dedicated to praying for people who desire freedom from sinful
                habits, occult practices, spiritual fear and every influence
                that draws them away from God.
              </p>
              <p>
                We believe that deliverance begins with turning to Jesus
                Christ, accepting His salvation and allowing His Word to
                transform our lives.
              </p>
            </div>

            <div className="deliverance-video-column">
              <div className="deliverance-video-heading">
                <PlayCircle size={23} />
                <h2>PRAYER AND BIBLICAL ENCOURAGEMENT</h2>
              </div>
              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </section>

        {/* BIBLE VERSES */}
        <section className="deliverance-bible-section deliverance-section">
          <div className="deliverance-section-heading">
            <span className="deliverance-section-label">
              GOD'S WORD BRINGS FREEDOM AND HOPE
            </span>
            <h2>HOLY BIBLE VERSES – KJV</h2>
            <div className="deliverance-heading-line" />
          </div>

          <div className="deliverance-testament-tabs">
            <button
              type="button"
              className={activeTestament === "old" ? "active" : ""}
              onClick={() => setActiveTestament("old")}
            >
              <BookOpen size={17} />
              Old Testament – 10 Verses
            </button>

            <button
              type="button"
              className={activeTestament === "new" ? "active" : ""}
              onClick={() => setActiveTestament("new")}
            >
              <Cross size={17} />
              New Testament – 10 Verses
            </button>
          </div>

          {activeTestament === "old" ? (
            <VerseList verses={oldTestamentVerses} />
          ) : (
            <VerseList verses={newTestamentVerses} startNumber={11} />
          )}
        </section>

        {/* HEARTFELT PRAYER */}
        <section className="deliverance-prayer-section deliverance-section">
          <div className="deliverance-prayer-decoration">
            <HandHeart size={38} />
          </div>

          <div className="deliverance-prayer-content">
            <span className="deliverance-section-label">
              A PRAYER FOR FREEDOM AND RESTORATION
            </span>
            <h2>OUR HEARTFELT PRAYER FOR DELIVERANCE</h2>

            <p>
              Heavenly Father, our Almighty God, we come before Your holy
              presence in the precious name of our Lord Jesus Christ.
            </p>

            <p>
              Father, we pray for every person who is struggling with sin,
              destructive habits, fear, spiritual confusion, occult practices
              or any form of bondage. You know every heart and every hidden
              struggle. Please draw each person towards Your saving grace.
            </p>

            <p>
              Lord Jesus, lead those who are trapped in sinful habits to
              genuine repentance and a transformed life. Give them strength
              to reject temptation and wisdom to make right decisions.
            </p>

            <p>
              Comfort those who are frightened by witchcraft, black magic or
              spiritual oppression. Remove fear from their hearts and help
              them place their confidence in You.
            </p>

            <p>
              Strengthen everyone who is struggling with deception,
              discouragement and spiritual weakness. Teach us to stand firm
              in Your Word and live according to Your truth.
            </p>

            <p>
              May Your Holy Spirit renew our hearts, strengthen our faith and
              guide our steps. Let our lives become testimonies of Your love,
              mercy and saving grace.
            </p>

            <p className="deliverance-prayer-ending">
              In the mighty name of Jesus Christ, we pray. Amen.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

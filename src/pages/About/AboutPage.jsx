import { useState, useEffect } from "react";
import {
  HeartHandshake,
  Cross,
  Globe2,
  BookOpen,
  Heart,
  HandHeart,
  MessageCircle,
  PlayCircle,
  Phone,
  Quote,
  Mail,
  UserRound,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Target,
  Compass,
} from "lucide-react";

import pastorPhoto from "../../assets/images/founder/pastor-pr-pani.png";
import wifePhoto from "../../assets/images/christadasi.jpg";

import "../../styles/pages/about/AboutPage.css";
import SEO from "../../components/common/SEO";

const firstVideos = [
  "REPflGpTXPM",
  "sCOyaPJqB6I",
  "4dr9Tk91qoU",
  "BVfRkwZz7zg",
];

const secondVideos = [
  "P6kSkZxU1n8",
  "YEBx2hIL1rU",
  "1xCYrGa3XGs",
  "MT31HLkQ2Kw",
];
/* ==========================================
   ABOUT US HERO SLIDES
========================================== */

const aboutHeroSlides = [
  {
    eyebrow: "EVANGELISM AND SOUL WINNING",
    title: "SHARING THE GOSPEL, WINNING SOULS",
    description:
      "Proclaiming the Good News of Jesus Christ, sharing God's everlasting love and encouraging people to receive the message of salvation.",
    buttonText: "Explore Evangelism",
    link: "/about/evangelism-and-soul-winning",
    icon: Cross,
  },
  {
    eyebrow: "MISSION AND VISION",
    title: "A VISION TO REACH PEOPLE AND FAMILIES",
    description:
      "Serving people throughout the world through prayer, faith, compassion and the love of our Lord Jesus Christ.",
    buttonText: "Discover Our Vision",
    link: "/about/mission-and-vision",
    icon: Globe2,
  },
  {
    eyebrow: "MISSION STATEMENT",
    title: "SHARING GOD'S LOVE THROUGH SERVICE",
    description:
      "Our mission is to proclaim the Gospel, pray for individuals and families, encourage the suffering and serve others with Christ-like love.",
    buttonText: "Read Our Mission",
    link: "/about/mission-statement",
    icon: HeartHandshake,
  },
  {
    eyebrow: "MISSION FAITH AND BELIEF",
    title: "ROOTED IN THE WORD OF GOD",
    description:
      "Our faith and beliefs are founded upon the Holy Bible and the teachings of our Lord and Saviour Jesus Christ.",
    buttonText: "Explore Our Beliefs",
    link: "/about/mission-faith-and-belief",
    icon: BookOpen,
  },
  {
    eyebrow: "OUR GOAL",
    title: "REACHING HEARTS, STRENGTHENING FAMILIES",
    description:
      "Encouraging people to grow in faith, experience God's love and become faithful witnesses of Jesus Christ.",
    buttonText: "Discover Our Goals",
    link: "/about/our-goal",
    icon: Target,
  },
  {
    eyebrow: "CONTACT US",
    title: "WE ARE HERE TO PRAY WITH YOU",
    description:
      "Connect with INTERNATIONAL PRAYER LINE – GOD'S FAMILY for prayer, spiritual encouragement and support.",
    buttonText: "Get in Touch",
    link: "/about/contact-us",
    icon: MessageCircle,
  },
];
const oldTestamentVerses = [
  {
    reference: "Genesis 12:3",
    text: "And I will bless them that bless thee, and curse him that curseth thee: and in thee shall all families of the earth be blessed.",
  },
  {
    reference: "Deuteronomy 6:5",
    text: "And thou shalt love the LORD thy God with all thine heart, and with all thy soul, and with all thy might.",
  },
  {
    reference: "1 Chronicles 16:24",
    text: "Declare his glory among the heathen; his marvellous works among all nations.",
  },
  {
    reference: "Psalm 67:2",
    text: "That thy way may be known upon earth, thy saving health among all nations.",
  },
  {
    reference: "Psalm 96:3",
    text: "Declare his glory among the heathen, his wonders among all people.",
  },
  {
    reference: "Psalm 100:2",
    text: "Serve the LORD with gladness: come before his presence with singing.",
  },
  {
    reference: "Proverbs 11:30",
    text: "The fruit of the righteous is a tree of life; and he that winneth souls is wise.",
  },
  {
    reference: "Isaiah 6:8",
    text: "Also I heard the voice of the Lord, saying, Whom shall I send, and who will go for us? Then said I, Here am I; send me.",
  },
  {
    reference: "Isaiah 52:7",
    text: "How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace; that bringeth good tidings of good, that publisheth salvation; that saith unto Zion, Thy God reigneth!",
  },
  {
    reference: "Micah 6:8",
    text: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 5:16",
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Mark 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "John 13:34",
    text: "A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another.",
  },
  {
    reference: "John 15:12",
    text: "This is my commandment, That ye love one another, as I have loved you.",
  },
  {
    reference: "Acts 1:8",
    text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "Romans 10:14",
    text: "How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard? and how shall they hear without a preacher?",
  },
  {
    reference: "1 Corinthians 13:13",
    text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity.",
  },
  {
    reference: "2 Corinthians 5:20",
    text: "Now then we are ambassadors for Christ, as though God did beseech you by us: we pray you in Christ's stead, be ye reconciled to God.",
  },
  {
    reference: "Ephesians 2:10",
    text: "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
  },
];

const commitments = [
  "Proclaim the Gospel of Jesus Christ faithfully and lovingly.",
  "Encourage repentance, faith, forgiveness and salvation through Jesus Christ.",
  "Pray for individuals and families facing different challenges.",
  "Encourage believers to grow through Bible reading, prayer and fellowship.",
  "Support the spiritual growth of new believers.",
  "Share God's love through compassion, kindness and practical service.",
  "Encourage unity, peace and love among people and families.",
  "Remain faithful to the teachings and authority of the Holy Bible.",
];

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];
function AboutHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % aboutHeroSlides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % aboutHeroSlides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + aboutHeroSlides.length) % aboutHeroSlides.length,
    );
  };

  const slide = aboutHeroSlides[activeSlide];
  const SlideIcon = slide.icon;

  return (
    <section className="about-hero">
      <div className="about-hero-image" aria-hidden="true" />
      <div className="about-hero-overlay" />

      <div className="container about-hero-content">
        <div className="about-hero-text" key={activeSlide}>
          <span className="about-hero-label">
            <SlideIcon size={18} />
            {slide.eyebrow}
          </span>

          <h1>{slide.title}</h1>

          <p>{slide.description}</p>

          <a href={slide.link} className="about-hero-button">
            {slide.buttonText}
            <ArrowUpRight size={19} />
          </a>

          <div className="about-hero-brand">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </div>
        </div>
      </div>

      <div className="about-hero-controls">
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="about-hero-arrow"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="about-hero-dots">
          {aboutHeroSlides.map((item, index) => (
            <button
              key={item.eyebrow}
              type="button"
              onClick={() => setActiveSlide(index)}
              className={activeSlide === index ? "active" : ""}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="about-hero-arrow"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}
function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="about-section-heading">
      {eyebrow && <span className="about-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}

      <div className="about-heading-line">
        <span />
        <Cross size={17} />
        <span />
      </div>
    </div>
  );
}

function VideoGrid({ videos, title }) {
  return (
    <section className="about-video-section">
      <div className="about-video-heading">
        <span>
          <PlayCircle size={17} />
          WATCH & BE ENCOURAGED
        </span>
        <h3>{title}</h3>
      </div>

      <div className="about-video-grid">
        {videos.map((videoId, index) => (
          <div className="about-video-card" key={videoId}>
            <div className="about-video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                title={`${title} video ${index + 1}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function VerseGroup({ title, verses }) {
  return (
    <div className="about-verse-group">
      <h3>{title}</h3>

      <div className="about-verses-grid">
        {verses.map((verse, index) => (
          <div className="about-verse-card" key={`${verse.reference}-${index}`}>
            <span className="about-verse-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h4>{verse.reference}</h4>
              <p>{verse.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutBibleVerses() {
  const [activeTestament, setActiveTestament] = useState("oldTestament");

  return (
    <section className="about-bible-section">
      <div className="about-section-heading">
        <span className="about-eyebrow">GOD'S WORD FOR EVERY HEART</span>
        <h2>20 IMPORTANT BIBLE VERSES – ABOUT US</h2>
        <p>
          Discover biblical verses that inspire us to share God's love, proclaim
          the Gospel and serve others.
        </p>
      </div>

      <div className="about-bible-tabs">
        <button
          type="button"
          className={activeTestament === "oldTestament" ? "active" : ""}
          onClick={() => setActiveTestament("oldTestament")}
        >
          Old Testament
          <span>10 Verses</span>
        </button>

        <button
          type="button"
          className={activeTestament === "newTestament" ? "active" : ""}
          onClick={() => setActiveTestament("newTestament")}
        >
          New Testament
          <span>10 Verses</span>
        </button>
      </div>

      {activeTestament === "oldTestament" ? (
        <VerseGroup title="OLD TESTAMENT" verses={oldTestamentVerses} />
      ) : (
        <VerseGroup title="NEW TESTAMENT" verses={newTestamentVerses} />
      )}
    </section>
  );
}

/* ==========================================
   SELECTABLE TESTIMONIALS
========================================== */

const testimonials = [
  {
    name: "Pastor P. R. Pani",
    role: "Founder Cum President",
    heading: "Founder's Testimony",
    image: pastorPhoto,
    link: "/founder",
  },
  {
    name: "Evangelist Christidasi Pani",
    role: "Founder's Wife",
    heading: "Founder's Wife Testimony",
    image: wifePhoto,
    link: "/founder/wife-testimony",
  },
];

function TestimonialSection() {
  return (
    <section className="about-testimonial-section">
      <div className="about-testimonial-heading">
        <span className="about-eyebrow">PERSONAL TESTIMONIES</span>
        <h2>TESTIMONIES OF GOD'S GRACE</h2>
        <p>
          Read the testimonies and ministry journeys of our founding family.
        </p>
      </div>

      <div className="about-testimonial-content">
        {testimonials.map((item) => (
          <div className="about-testimonial-card" key={item.name}>
            <div className="about-testimonial-photo">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="about-testimonial-info">
              <span className="about-eyebrow">{item.heading}</span>
              <h3>{item.name}</h3>
              <p>{item.role}</p>

              <a href={item.link} className="about-testimonial-link">
                Read Testimony
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==========================================
   CONTACT SECTION
========================================== */

function AboutContactSection() {
  return (
    <section className="about-contact-section">
      <div className="about-contact-details">
        <span className="about-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
        <h2>PRAYER SUPPORT CONTACT</h2>

        <p className="about-contact-description">
          You are welcome to contact INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          for prayer, spiritual encouragement and support.
        </p>

        <div className="about-contact-number-list">
          {phoneNumbers.map((number, index) => {
            const formattedNumber = number.replace(
              /(\+91)(\d{5})(\d{5})/,
              "$1 $2 $3",
            );

            return (
              <div className="about-contact-number" key={number}>
                <div className="about-contact-number-icon">
                  <Phone size={19} />
                </div>

                <div className="about-contact-number-info">
                  <span>
                    PRAYER SUPPORT {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{formattedNumber}</strong>
                </div>

                <div className="about-contact-actions">
                  <a
                    href={`tel:${number}`}
                    aria-label={`Call ${formattedNumber}`}
                  >
                    <Phone size={16} />
                  </a>

                  <a
                    href={`https://wa.me/${number.replace("+", "")}?text=${encodeURIComponent(
                      "Hello, I would like to request prayer and spiritual support.",
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp ${formattedNumber}`}
                  >
                    <MessageCircle size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="about-contact-email">
          <Mail size={18} />
          <a href="mailto:godsfamily2001@gmail.com">godsfamily2001@gmail.com</a>
        </div>
      </div>

      <div className="about-contact-message">
        <div className="about-contact-message-icon">
          <HandHeart size={34} />
        </div>

        <span>YOU ARE NOT ALONE</span>

        <h3>Need Prayer or Spiritual Support?</h3>

        <p>
          Whatever your situation may be, you are welcome to reach out to us. We
          would be glad to receive your prayer request and stand with you in
          prayer.
        </p>

        <a
          href={`https://wa.me/${phoneNumbers[0].replace("+", "")}?text=${encodeURIComponent(
            "Hello, I would like to request prayer and spiritual support.",
          )}`}
          target="_blank"
          rel="noreferrer"
          className="about-contact-cta"
        >
          Send Prayer Request
          <ArrowUpRight size={18} />
        </a>

        <div className="about-contact-message-decoration">
          <HeartHandshake size={75} />
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   ABOUT PAGE
========================================== */

function AboutPage() {
  return (
    <>
      <SEO
        title="International Prayer Tower"
        description="Connect with International Prayer Line – God's Family through our International Prayer Tower. Share your prayer requests and join us in prayer for healing, peace, protection, family blessings and God's guidance."
        path="/prayer-tower/online-prayer-tower"
      />
      <main className="about-page">
        {/* HERO */}
        <AboutHero />

        <div className="container about-page-container">
          {/* VIDEO LEFT / ABOUT CONTENT RIGHT */}
          <section className="about-feature-row">
            <div className="about-feature-video">
              <VideoGrid
                videos={firstVideos}
                title="Our Ministry – Video Gallery"
              />
            </div>

            <div className="about-feature-content">
              <span className="about-eyebrow">OUR HEART AND PURPOSE</span>
              <h2>ABOUT US –</h2>

              <p>
                Welcome to INTERNATIONAL PRAYER LINE – GOD’S FAMILY, a Christian
                ministry committed to sharing the everlasting love, grace, truth
                and salvation of our Lord Jesus Christ with people and families
                throughout the world.
              </p>

              <p>
                We believe that every human being is precious in the sight of
                Almighty God. Whatever a person's nationality, language,
                culture, social position or circumstances may be, God's love is
                available to all. Our desire is to reach hearts with the Gospel,
                encourage people through the Word of God, pray for those who are
                suffering and guide individuals and families towards a closer
                relationship with Jesus Christ.
              </p>

              <p>
                Our ministry is founded upon the teachings of the Holy Bible and
                the Great Commission of our Lord Jesus Christ. We believe that
                the Church is called not only to proclaim the Gospel but also to
                demonstrate the love of Christ through prayer, compassion,
                fellowship, encouragement and practical service.
              </p>

              <p>
                Through evangelism, soul winning, online prayer support,
                spiritual counselling, Bible teaching and other ministry
                activities, we desire to reach people who need hope, comfort,
                guidance and the message of eternal life.
              </p>

              <p>
                We especially remember those who feel lonely, forgotten,
                rejected, discouraged or burdened by life's difficulties. We
                desire to encourage them with the truth that God loves them,
                hears sincere prayers and invites them to come to Him through
                Jesus Christ.
              </p>

              <div className="about-feature-highlights">
                <span>
                  <HeartHandshake size={17} /> Prayer and Compassion
                </span>
                <span>
                  <Cross size={17} /> Gospel and Salvation
                </span>
                <span>
                  <Globe2 size={17} /> Worldwide Ministry
                </span>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <TestimonialSection />

          {/* OUR COMMITMENT */}
          <section className="about-commitment-section">
            <div className="about-commitment-heading">
              <div className="about-feature-icon">
                <HeartHandshake size={29} />
              </div>

              <div>
                <span className="about-eyebrow">WHAT GUIDES OUR SERVICE</span>
                <h2>OUR COMMITMENT</h2>
                <p>Our commitment is to:</p>
              </div>
            </div>

            <div className="about-commitment-grid">
              {commitments.map((item, index) => (
                <div className="about-commitment-item" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* MINISTRY ACTIVITIES */}
          <section className="about-activities-section">
            <div className="about-activity-icon">
              <Globe2 size={30} />
            </div>

            <div>
              <span className="about-eyebrow">
                SERVING PEOPLE THROUGH FAITH
              </span>
              <h2>OUR MINISTRY ACTIVITIES</h2>

              <p>
                Our ministry activities include evangelism and soul winning,
                prayer and counselling, online prayer support, Bible teaching,
                spiritual encouragement and compassionate service. Through these
                activities, we desire to make the love of Christ known and help
                people grow in faith.
              </p>

              <p>
                We invite churches, pastors, evangelists, prayer partners,
                Christian families, volunteers and well-wishers to join us in
                prayer and suitable ministry activities. Every person can
                contribute through sincere prayer, encouragement, service and
                the gifts God has entrusted to them.
              </p>
            </div>
          </section>

          {/* SECOND CONTENT LEFT / VIDEOS RIGHT */}
          <section className="about-feature-row about-feature-row-reverse">
            <div className="about-feature-content">
              <span className="about-eyebrow">
                SERVING GOD BY SERVING HIS PEOPLE
              </span>
              <h2>OUR MINISTRY IN ACTION</h2>

              <p>
                Through our ministry activities, we desire to share God's love,
                encourage people through prayer and help individuals and
                families grow in their faith in Jesus Christ.
              </p>

              <p>
                We welcome pastors, evangelists, churches, prayer partners and
                Christian believers to join hands with us in prayer, fellowship
                and suitable ministry activities.
              </p>

              <div className="about-feature-highlights">
                <span>
                  <Heart size={17} /> Love and Fellowship
                </span>
                <span>
                  <HandHeart size={17} /> Compassionate Service
                </span>
                <span>
                  <BookOpen size={17} /> Biblical Encouragement
                </span>
              </div>
            </div>

            <div className="about-feature-video">
              <VideoGrid
                videos={secondVideos}
                title="More About Our Ministry"
              />
            </div>
          </section>

          {/* MOTTO */}
          <section className="about-motto-section">
            <Quote size={31} />
            <span className="about-eyebrow">OUR MOTTO</span>

            <h2>
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE AND FAMILIES
              OF THE WORLD.
            </h2>

            <p>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</p>
          </section>

          {/* INVITATION */}
          <section className="about-invitation-section">
            <div className="about-invitation-icon">
              <Heart size={27} />
            </div>

            <div>
              <span className="about-eyebrow">YOU ARE WELCOME</span>
              <h2>A HEARTFELT INVITATION</h2>

              <p>
                Dear friend, you are warmly invited to become part of this
                family of faith. Please explore our ministry pages, read the
                Word of God, send us your prayer requests and pray for people
                who are in need.
              </p>

              <p>
                May the Lord help us become faithful witnesses of His love,
                bringing hope to the discouraged, comfort to the suffering and
                the message of salvation to those who have not yet received
                Jesus Christ.
              </p>
            </div>
          </section>

          {/* CONTACT DETAILS */}
          <AboutContactSection />

          {/* BIBLE VERSES */}
          <section className="about-bible-section">
            {/* <SectionHeading
            eyebrow="GOD'S WORD IS OUR FOUNDATION"
            title="20 IMPORTANT BIBLE VERSES – ABOUT US"
            description="Old Testament and New Testament promises from the King James Version."
          /> */}

            <AboutBibleVerses />
          </section>

          {/* VISITOR PRAYER */}
          <section className="about-visitor-prayer">
            <div className="about-prayer-icon">
              <HandHeart size={31} />
            </div>

            <span className="about-eyebrow">A PRAYER FOR YOU</span>
            <h2>A HEART-TOUCHING PRAYER FOR EVERY VISITOR</h2>

            <div className="about-prayer-copy">
              <p>
                Heavenly Father, Almighty God, we come before Your holy presence
                in the precious name of our Lord and Saviour Jesus Christ.
              </p>

              <p>
                Thank You for Your everlasting love, mercy and grace. Thank You
                for bringing every visitor to this website. Lord, please touch
                every heart that reads these words. Let those who are
                discouraged receive hope, those who are suffering receive
                comfort, and those who are searching for truth come to know
                Jesus Christ personally.
              </p>

              <p>
                Bless every individual and family. Strengthen those who are
                weak, comfort those who are grieving, guide those who are
                confused and give wisdom to those who are making important
                decisions. Remember the poor, the needy, the sick, the lonely
                and all who feel forgotten.
              </p>

              <p>
                Bless this ministry and guide everyone who serves in Your name.
                Give us humble hearts, sincere faith and genuine love for
                people. Help us proclaim Your Word faithfully and serve others
                without pride or selfishness.
              </p>

              <p>
                May many hearts come to repentance, receive forgiveness through
                Jesus Christ and walk in the newness of life. Let Your name be
                glorified through our words, prayers and actions.
              </p>

              <p>
                We surrender this ministry and every visitor into Your loving
                hands. In the mighty and precious name of Jesus Christ we pray.
                <strong> AMEN.</strong>
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default AboutPage;

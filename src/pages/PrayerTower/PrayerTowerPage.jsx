import { useState , useEffect} from "react";
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  BookOpen,
  Globe2,
  Video,
  Play,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Cross,
  Users,
  HandHeart,
  ShieldCheck,
  Church,
  Sparkles,
  Heart,
  CheckCircle2,
  UserRound,
   ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "../../styles/pages/prayerTower/PrayerTowerPage.css";

const videoGroups = [
  {
    title: "Prayer Tower Ministry Videos",
    videos: [
      { id: "yEdn6byriFE", title: "Prayer Ministry Video 1" },
      { id: "uok8MNJFRjg", title: "Prayer Ministry Video 2" },
      { id: "bg7wASJGppc", title: "Prayer Ministry Video 3" },
      { id: "mAbUhtYHdak", title: "Prayer Ministry Video 4" },
    ],
  },
  {
    title: "Faith, Prayer and Spiritual Encouragement",
    videos: [
      { id: "CiIdrwfjKks", title: "Prayer Ministry Video 5" },
      { id: "L2_Yn-ThmtA", title: "Prayer Ministry Video 6" },
      { id: "KTw83lDeowQ", title: "Prayer Ministry Video 7" },
      { id: "pOqM1WKEbb4", title: "Prayer Ministry Video 8" },
    ],
  },
];

const purposes = [
  "To encourage people to develop a personal relationship with God through prayer.",
  "To pray for individuals and families experiencing difficulties.",
  "To encourage the sick and suffering through prayer and the promises of Scripture.",
  "To pray for family peace, unity, forgiveness and restoration.",
  "To encourage people seeking spiritual freedom and growth in Christ.",
  "To pray for children, youth, parents and elderly people.",
  "To intercede for churches, pastors, evangelists and Christian ministries.",
  "To pray for the salvation of people and the spiritual growth of believers.",
  "To encourage prayer for our communities, country and nations.",
  "To glorify God through a life of faith, love and obedience.",
];

const contacts = [
  {
    number: "+91 87540 54789",
    tel: "+918754054789",
    whatsapp: "918754054789",
  },
  {
    number: "+91 96774 86631",
    tel: "+919677486631",
    whatsapp: "919677486631",
  },
  {
    number: "+91 81240 13328",
    tel: "+918124013328",
    whatsapp: "918124013328",
  },
  {
    number: "+91 87546 85724",
    tel: "+918754685724",
    whatsapp: "918754685724",
  },
];

const oldTestamentVerses = [
  {
    reference: "1 Samuel 12:23",
    text: "Moreover as for me, God forbid that I should sin against the LORD in ceasing to pray for you: but I will teach you the good and the right way:",
  },
  {
    reference: "2 Chronicles 7:14",
    text: "If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land.",
  },
  {
    reference: "Psalm 5:3",
    text: "My voice shalt thou hear in the morning, O LORD; in the morning will I direct my prayer unto thee, and will look up.",
  },
  {
    reference: "Psalm 34:17",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Psalm 46:1",
    text: "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 55:17",
    text: "Evening, and morning, and at noon, will I pray, and cry aloud: and he shall hear my voice.",
  },
  {
    reference: "Psalm 65:2",
    text: "O thou that hearest prayer, unto thee shall all flesh come.",
  },
  {
    reference: "Psalm 91:15",
    text: "He shall call upon me, and I will answer him: I will be with him in trouble; I will deliver him, and honour him.",
  },
  {
    reference: "Isaiah 56:7",
    text: "Even them will I bring to my holy mountain, and make them joyful in my house of prayer: their burnt offerings and their sacrifices shall be accepted upon mine altar; for mine house shall be called an house of prayer for all people.",
  },
  {
    reference: "Jeremiah 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 6:6",
    text: "But thou, when thou prayest, enter into thy closet, and when thou hast shut thy door, pray to thy Father which is in secret; and thy Father which seeth in secret shall reward thee openly.",
  },
  {
    reference: "Matthew 7:7",
    text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:",
  },
  {
    reference: "Matthew 18:20",
    text: "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Mark 11:24",
    text: "Therefore I say unto you, What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them.",
  },
  {
    reference: "Luke 18:1",
    text: "And he spake a parable unto them to this end, that men ought always to pray, and not to faint;",
  },
  {
    reference: "John 14:13",
    text: "And whatsoever ye shall ask in my name, that will I do, that the Father may be glorified in the Son.",
  },
  {
    reference: "Romans 12:12",
    text: "Rejoicing in hope; patient in tribulation; continuing instant in prayer;",
  },
  {
    reference: "Ephesians 6:18",
    text: "Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints;",
  },
  {
    reference: "Philippians 4:6",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
  },
  {
    reference: "1 Thessalonians 5:17",
    text: "Pray without ceasing.",
  },
];

const testimonies = [
  {
    id: "founder",
    title: "Founder's Testimony",
    subtitle: "My Testimony and the Calling of God",
    description:
      "Read the founder's testimony of God's grace, healing and calling.",
    path: "/founder/founders-testimony",
  },
  {
    id: "new-life",
    title: "Founder's New Life",
    subtitle: "A New Life in Christ",
    description:
      "Discover the founder's testimony and journey of new life in Christ.",
    path: "/founder/founders-new-life",
  },
  {
    id: "wife",
    title: "Founder's Wife Testimony",
    subtitle: "Tribulation and Glory",
    description:
      "Read Evangelist Christadasi Pani's testimony of God's grace and faithfulness.",
    path: "/founder/founders-wife-testimony",
  },
];


/* ==========================================
   PRAYER TOWER HERO SLIDES
========================================== */

const prayerTowerSlides = [
  {
    eyebrow: "ONLINE PRAYER TOWER",
    title: "A HOUSE OF PRAYER FOR ALL PEOPLE",
    description:
      "Bring your burdens, needs and concerns before Almighty God. Connect with INTERNATIONAL PRAYER LINE – GOD'S FAMILY for prayer and spiritual encouragement.",
    buttonText: "Visit Online Prayer Tower",
    link: "/prayer-tower/online-prayer-tower",
    icon: HeartHandshake,
  },
  {
    eyebrow: "PRAYER AND COUNSELING",
    title: "YOU ARE NOT ALONE IN YOUR STRUGGLES",
    description:
      "Receive prayer, biblical encouragement and spiritual guidance as you walk through difficult circumstances and seek God's wisdom.",
    buttonText: "Prayer and Counseling",
    link: "/prayer-tower/prayer-and-counseling",
    icon: HandHeart,
  },
  {
    eyebrow: "ONLINE PRAYER MEETINGS",
    title: "UNITED TOGETHER IN FAITH AND PRAYER",
    description:
      "Come together with fellow believers through online prayer meetings to worship God, study His Word and pray for individuals and families.",
    buttonText: "Explore Prayer Meetings",
    link: "/prayer-tower/online-prayer-meetings",
    icon: Users,
  },
  {
    eyebrow: "FORGIVENESS OF SINS",
    title: "FIND FORGIVENESS THROUGH JESUS CHRIST",
    description:
      "Discover the biblical message of repentance, God's mercy and the forgiveness available through our Lord and Saviour Jesus Christ.",
    buttonText: "Discover God's Forgiveness",
    link: "/prayer-tower/forgiveness-of-sins",
    icon: Heart,
  },
  {
    eyebrow: "SALVATION",
    title: "RECEIVE THE GIFT OF ETERNAL LIFE",
    description:
      "Learn about the Good News of salvation through Jesus Christ and the invitation to believe in Him and follow His way.",
    buttonText: "Learn About Salvation",
    link: "/prayer-tower/salvation",
    icon: Cross,
  },
  {
    eyebrow: "FOR SPIRITUAL GROWTH",
    title: "GROW STRONGER IN YOUR WALK WITH GOD",
    description:
      "Build your spiritual life through Bible reading, prayer, faith, fellowship and obedience to the Word of God.",
    buttonText: "Explore Spiritual Growth",
    link: "/prayer-tower/for-spiritual-growth",
    icon: BookOpen,
  },
  {
    eyebrow: "FAITH TILL END",
    title: "REMAIN FAITHFUL UNTIL THE END",
    description:
      "Be encouraged to remain steadfast in faith, trust God's promises and continue following Jesus Christ through every season of life.",
    buttonText: "Strengthen Your Faith",
    link: "/prayer-tower/faith-till-end",
    icon: ShieldCheck,
  },
];


function PrayerTowerHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % prayerTowerSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = prayerTowerSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + prayerTowerSlides.length) % prayerTowerSlides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % prayerTowerSlides.length);
  };

  return (
    <section className="pt-hero">
      <div className="pt-hero-decoration pt-hero-decoration-one" />
      <div className="pt-hero-decoration pt-hero-decoration-two" />

      {/* LEFT SIDE CONTENT */}
      <div className="pt-hero-inner">
        <div className="pt-hero-content" key={activeSlide}>
          <span className="pt-hero-label">
            <SlideIcon size={16} />
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY
          </span>

          <h1>{currentSlide.title}</h1>

          <div className="pt-hero-line" />

          <p>{currentSlide.description}</p>

          <Link to={currentSlide.link} className="pt-hero-button">
            {currentSlide.buttonText}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* RIGHT SIDE SLIDER CONTROLS */}
      <div className="pt-hero-controls">
        <button
          type="button"
          className="pt-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="pt-hero-dots">
          {prayerTowerSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`pt-hero-dot ${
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
          className="pt-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}



function VideoGallery({ group }) {
  return (
    <div className="pt-video-panel">
      <div className="pt-video-heading">
        <div>
          <span className="pt-eyebrow">WATCH AND BE INSPIRED</span>
          <h3>{group.title}</h3>
        </div>
        <span className="pt-video-heading-icon">
          <Video size={21} />
        </span>
      </div>

      <div className="pt-video-grid">
        {group.videos.map((video) => (
          <article className="pt-video-card" key={video.id}>
            <div className="pt-video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="pt-video-caption">
              <span>
                <Play size={11} fill="currentColor" />
              </span>
              <h4>{video.title}</h4>
            </div>
          </article>
        ))}
      </div>

      <div className="pt-video-footer">
        <span>Faith • Hope • Love</span>
        <span>Sharing God's Message</span>
      </div>
    </div>
  );
}

function PurposeContent() {
  return (
    <div className="pt-content-panel">
      <span className="pt-eyebrow">OUR MINISTRY</span>
      <h2>OUR PURPOSE</h2>
      <p className="pt-content-lead">
        The purpose of our Prayer Tower Ministry is:
      </p>

      <div className="pt-purpose-list">
        {purposes.map((purpose, index) => (
          <div className="pt-purpose-item" key={purpose}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{purpose}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrayerSupportContent() {
  return (
    <div className="pt-content-panel">
      <span className="pt-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
      <h2>OUR PRAYER SUPPORT</h2>

      <p>
        We welcome prayer requests relating to personal needs, family matters,
        sickness, emotional burdens, education, employment, spiritual growth,
        salvation and other concerns.
      </p>

      <p>
        Our ministry seeks to pray with compassion and encourage people through
        the Holy Bible. We do not claim that every request will receive an
        immediate or particular outcome. We believe that God hears prayer and
        that His wisdom, timing and will are perfect.
      </p>

      <p>
        Prayer is not a substitute for medical treatment, emergency assistance
        or professional counselling when these are needed. We encourage people
        to seek appropriate help while continuing to trust God.
      </p>

      <div className="pt-content-highlights">
        <div>
          <span>
            <HeartHandshake size={20} />
          </span>
          <div>
            <h3>Prayer with Compassion</h3>
            <p>Bringing people and families before God in prayer.</p>
          </div>
        </div>
        <div>
          <span>
            <BookOpen size={20} />
          </span>
          <div>
            <h3>Biblical Encouragement</h3>
            <p>Encouragement through the promises of the Holy Bible.</p>
          </div>
        </div>
        <div>
          <span>
            <Globe2 size={20} />
          </span>
          <div>
            <h3>Prayer for Everyone</h3>
            <p>Praying for individuals, families, communities and nations.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrayerPartnerContent() {
  return (
    <div className="pt-content-panel pt-partner-panel">
      <span className="pt-eyebrow">UNITED IN PRAYER</span>
      <h2>BECOME A PRAYER PARTNER</h2>

      <p>
        We invite pastors, believers, families, churches and prayer partners to
        stand together in prayer. You can participate by praying regularly,
        sharing prayer requests, encouraging others and supporting suitable
        ministry activities.
      </p>

      <p>
        Let us become a united family of prayer, lifting one another before God
        and sharing the love of Jesus Christ with the world.
      </p>

      <div className="pt-partner-decoration">
        <span>
          <Users size={24} />
        </span>
        <div>
          <strong>United in Faith and Prayer</strong>
          <p>Let us pray for one another and encourage one another.</p>
        </div>
      </div>

      <Link to="/prayer-request" className="pt-action-button">
        Share Your Prayer Request
        <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}

function PrayerContacts() {
  return (
    <section className="pt-contacts-section">
      <div className="pt-section-heading">
        <span className="pt-eyebrow">
          WE ARE AVAILABLE TO RECEIVE YOUR PRAYER REQUEST
        </span>
        <h2>CONNECT WITH OUR PRAYER MINISTRY</h2>
        <p>Contact our ministry for prayer support concerning your needs.</p>
      </div>

      <div className="pt-contact-card">
        <div className="pt-contact-card-heading">
          <span>
            <HeartHandshake size={23} />
          </span>
          <div>
            <h3>ONLINE PRAYER CONTACT</h3>
            <p>Call or connect with us through WhatsApp.</p>
          </div>
        </div>

        <div className="pt-contact-list">
          {contacts.map((contact) => (
            <div className="pt-contact-row" key={contact.tel}>
              <div className="pt-contact-number">
                <Phone size={17} />
                <strong>{contact.number}</strong>
              </div>

              <div className="pt-contact-actions">
                <a
                  href={`tel:${contact.tel}`}
                  aria-label={`Call ${contact.number}`}
                >
                  <Phone size={15} />
                  Call
                </a>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp ${contact.number}`}
                  className="pt-whatsapp-link"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-contact-topics">
          <span>Prayer for Child Blessing</span>
          <span>Prayer for Kidney Failure</span>
        </div>
      </div>
    </section>
  );
}

function VerseGroup({ title, verses, startNumber }) {
  return (
    <div className="pt-verse-group">
      <h3 className="pt-verse-group-title">
        <BookOpen size={20} />
        {title}
      </h3>

      <div className="pt-verse-grid">
        {verses.map((verse, index) => (
          <article className="pt-verse-card" key={verse.reference}>
            <span className="pt-verse-number">
              {String(startNumber + index).padStart(2, "0")}
            </span>
            <h4>{verse.reference}</h4>
            <p>“{verse.text}”</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function PrayerTowerPage() {
  const [activeTestament, setActiveTestament] = useState("oldTestament");
  return (
    <main className="pt-page">
      {/* HERO */}
      <PrayerTowerHero />

      <div className="container pt-main-container">
        {/* INTRODUCTION */}
        <section className="pt-intro-section">
          <div className="pt-intro-icon">
            <HeartHandshake size={30} />
          </div>

          <div className="pt-intro-content">
            <span className="pt-eyebrow">WELCOME</span>
            <h2>OUR PRAYER TOWER MINISTRY</h2>

            <p>
              Welcome to the Prayer Tower Ministry of{" "}
              <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>.
            </p>

            <p>
              Prayer is one of the greatest privileges given to us by Almighty
              God. Through prayer, we can approach our Heavenly Father, express
              our gratitude, share our burdens, seek His wisdom and surrender
              our lives to His will.
            </p>

            <p>
              Our Prayer Tower Ministry is established with a heartfelt desire
              to pray for individuals, families, communities and nations. We
              believe that people everywhere need God's love, guidance, comfort
              and saving grace. No matter what challenges a person may be
              facing, we encourage everyone to turn to God in sincere prayer and
              trust in His wisdom.
            </p>

            <p>
              Our desire is to make this ministry a place of spiritual
              encouragement where people can submit their prayer requests,
              receive biblical support and grow in their relationship with Jesus
              Christ.
            </p>
          </div>
        </section>

        {/* FIRST ROW: FOUR VIDEOS LEFT + OUR PURPOSE RIGHT */}
        <section className="pt-feature-row">
          <VideoGallery group={videoGroups[0]} />
          <PurposeContent />
        </section>

        {/* SECOND ROW: SUPPORT LEFT + FOUR VIDEOS RIGHT */}
        <section className="pt-feature-row pt-feature-row-reverse">
          <PrayerSupportContent />
          <VideoGallery group={videoGroups[1]} />
        </section>

        {/* THIRD CONTENT ROW */}
        <section className="pt-partner-section">
          <div className="pt-partner-icon">
            <HandHeart size={27} />
          </div>
          <PrayerPartnerContent />
        </section>

        {/* MOTTO */}
        <section className="pt-motto">
          <span className="pt-motto-icon">
            <Cross size={25} />
          </span>
          <span className="pt-eyebrow">OUR MOTTO</span>
          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE AND FAMILIES
            OF THE WORLD.
          </h2>
        </section>

        {/* TESTIMONIES */}
        {/* <TestimonySection /> */}

        {/* CONTACTS - NUMBERS SHOWN ONLY ONCE */}
        <PrayerContacts />

        <section className="pt-verses-section">
          <div className="pt-section-heading">
            <span className="pt-section-label">GOD'S WORD FOR OUR LIVES</span>
            <h2>20 IMPORTANT BIBLE VERSES – PRAYER TOWER MINISTRY</h2>
            <p>
              Be encouraged through the promises and teachings of God's Word.
            </p>
          </div>

          <div className="pt-testament-tabs">
            <button
              className={activeTestament === "oldTestament" ? "active" : ""}
              onClick={() => setActiveTestament("oldTestament")}
            >
              Old Testament
            </button>

            <button
              className={activeTestament === "newTestament" ? "active" : ""}
              onClick={() => setActiveTestament("newTestament")}
            >
              New Testament
            </button>
          </div>

          <div className="pt-verses-grid">
            {(activeTestament === "oldTestament"
              ? oldTestamentVerses
              : newTestamentVerses
            ).map((verse, index) => (
              <article className="pt-verse-card" key={verse.reference}>
                <span className="pt-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{verse.reference}</h3>
                <p>{verse.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* HEART-TOUCHING PRAYER */}
        <section className="pt-ministry-prayer">
          <div className="pt-prayer-heading">
            <span className="pt-prayer-icon">
              <Sparkles size={24} />
            </span>
            <span className="pt-eyebrow">UNITED IN FAITH</span>
            <h2>A HEART-TOUCHING PRAYER FOR THE PRAYER TOWER MINISTRY</h2>
          </div>

          <div className="pt-prayer-body">
            <p>
              Heavenly Father, Almighty God, we come into Your holy presence in
              the precious name of our Lord Jesus Christ.
            </p>

            <p>
              Thank You for the privilege of prayer and for inviting us to bring
              our burdens before You. Lord, bless INTERNATIONAL PRAYER LINE –
              GOD’S FAMILY and make this Prayer Tower a place of sincere prayer,
              biblical encouragement and Christian love.
            </p>

            <p>
              Remember every person who is suffering, every family facing
              difficulties, every sick person seeking strength, and everyone who
              feels lonely, helpless or discouraged. Comfort the broken-hearted,
              guide those who are confused and give wisdom to those who are
              making important decisions.
            </p>

            <p>
              Bless our prayer partners, pastors, volunteers and everyone who
              intercedes for others. Give us humble hearts, strong faith and
              genuine compassion. Help us never become weary of praying for
              people.
            </p>

            <p>
              May many hearts turn towards You, receive Jesus Christ and grow in
              faith. Let Your will be done in every life and may Your holy name
              be glorified through this ministry.
            </p>

            <p>In the mighty and precious name of Jesus Christ we pray.</p>

            <strong>AMEN.</strong>
          </div>
        </section>
      </div>
    </main>
  );
}


import { useState } from "react";
import {
  BookOpen,
  Cross,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  Send,
  Users,
  ShieldCheck,
  Sparkles,
  MonitorPlay,
  HandHeart,
  Church,
  BookText,
  Globe2 ,
  Star,
  Flame,
  ArrowRight,
  Quote,
} from "lucide-react";

import "../../styles/pages/about/MissionFaithBeliefPage.css";

const phoneNumbers = [
  { number: "+91 87540 54789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+91 96774 86631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+91 81240 13328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+91 87546 85724", tel: "+918754685724", whatsapp: "918754685724" },
];

const firstVideos = [
  "xXuWj3NCYfM",
  "gTMn5A06KMk",
  "dCXeH1kIPpA",
  "PyCEq4DFqIk",
];

const secondVideos = [
  "wih3XQ-bqRA",
  "glTVd6k-mds",
  "i9_Bzh49l50",
  "OjM-djBjM8g",
];

const beliefs = [
  {
    icon: BookOpen,
    title: "The Holy Bible",
    text: "We believe that the Holy Bible is God's Word and the foundation for Christian faith and practice.",
  },
  {
    icon: Church,
    title: "One True God",
    text: "We believe in one true and living God, who reveals Himself as Father, Son and Holy Ghost.",
  },
  {
    icon: Cross,
    title: "Jesus Christ",
    text: "We believe that Jesus Christ is the Son of God, our Lord and Saviour, who died for our sins and rose again.",
  },
  {
    icon: Heart,
    title: "Salvation",
    text: "We believe that forgiveness and eternal life are received through repentance and faith in Jesus Christ.",
  },
  {
    icon: Flame,
    title: "The Holy Spirit",
    text: "We believe in the Holy Spirit, who convicts, comforts, teaches, empowers and guides believers.",
  },
  {
    icon: MessageCircle,
    title: "Prayer",
    text: "We believe that prayer is a privilege through which believers communicate with God and seek His will.",
  },
  {
    icon: HandHeart,
    title: "Faith and Christian Living",
    text: "We believe that genuine faith should be reflected through love, obedience, forgiveness and good works.",
  },
  {
    icon: Users,
    title: "The Church and Fellowship",
    text: "We believe that believers should worship, learn God's Word and encourage one another in Christian fellowship.",
  },
  {
    icon: Globe2,
    title: "The Great Commission",
    text: "We believe that Christians are called to proclaim the Gospel and make disciples of all nations.",
  },
  {
    icon: Star,
    title: "Eternal Life",
    text: "We believe in the promise of eternal life through Jesus Christ.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Genesis 1:1",
    verse: "In the beginning God created the heaven and the earth.",
  },
  {
    reference: "Deuteronomy 6:4",
    verse: "Hear, O Israel: The LORD our God is one LORD:",
  },
  {
    reference: "Psalm 18:30",
    verse: "As for God, his way is perfect: the word of the LORD is tried: he is a buckler to all those that trust in him.",
  },
  {
    reference: "Psalm 119:105",
    verse: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "Proverbs 3:5",
    verse: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
  },
  {
    reference: "Isaiah 7:14",
    verse: "Therefore the Lord himself shall give you a sign; Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.",
  },
  {
    reference: "Isaiah 40:8",
    verse: "The grass withereth, the flower fadeth: but the word of our God shall stand for ever.",
  },
  {
    reference: "Isaiah 43:11",
    verse: "I, even I, am the LORD; and beside me there is no saviour.",
  },
  {
    reference: "Habakkuk 2:4",
    verse: "Behold, his soul which is lifted up is not upright in him: but the just shall live by his faith.",
  },
  {
    reference: "Malachi 3:6",
    verse: "For I am the LORD, I change not; therefore ye sons of Jacob are not consumed.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 28:19",
    verse: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:",
  },
  {
    reference: "John 1:1",
    verse: "In the beginning was the Word, and the Word was with God, and the Word was God.",
  },
  {
    reference: "John 1:14",
    verse: "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
  },
  {
    reference: "John 3:16",
    verse: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "John 14:6",
    verse: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
  },
  {
    reference: "John 14:26",
    verse: "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
  },
  {
    reference: "Acts 4:12",
    verse: "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.",
  },
  {
    reference: "Romans 10:9",
    verse: "That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.",
  },
  {
    reference: "2 Timothy 3:16",
    verse: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
  },
  {
    reference: "Hebrews 11:6",
    verse: "But without faith it is impossible to please him: for he that cometh to God must believe that he is, and that he is a rewarder of them that diligently seek him.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mfb-section-heading">
      <span className="mfb-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="mfb-heading-line" />
    </div>
  );
}

function PrayerContactGroup({ title, icon: Icon }) {
  return (
    <article className="mfb-contact-card">
      <div className="mfb-contact-heading">
        <span className="mfb-contact-icon"><Icon size={21} /></span>
        <h3>{title}</h3>
      </div>

      <span className="mfb-contact-label">WhatsApp No.</span>

      <div className="mfb-number-list">
        {phoneNumbers.map((contact, index) => (
          <div className="mfb-number-card" key={contact.tel}>
            <div>
              <span className="mfb-number-label">
                PRAYER SUPPORT {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{contact.number}</h4>
            </div>

            <div className="mfb-number-actions">
              <a href={`tel:${contact.tel}`} className="mfb-call-button">
                <Phone size={14} /> Call
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                  "Hello, I would like to contact you for prayer."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mfb-whatsapp-button"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mfb-contact-note">
        <HeartHandshake size={18} />
        <span>Whatever your situation, you are welcome to reach out to us.</span>
      </div>
    </article>
  );
}

function VideoGallery({ videos, title, subtitle }) {
  return (
    <div className="mfb-video-panel">
      <div className="mfb-video-heading">
        <span className="mfb-video-icon"><MonitorPlay size={22} /></span>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="mfb-video-grid">
        {videos.map((video, index) => (
          <div className="mfb-video-card" key={video}>
            <div className="mfb-video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${video}`}
                title={`${title} ${index + 1}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BibleVerseSection() {
  const [activeTestament, setActiveTestament] = useState("oldTestament");

  const verses =
    activeTestament === "oldTestament"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <section className="mfb-bible-section">
      <SectionHeading
        eyebrow="ROOTED IN SCRIPTURE"
        title="20 Important Bible Verses"
        description="Our Faith and Beliefs"
      />

      <div className="mfb-bible-tabs">
        <button
          type="button"
          className={activeTestament === "oldTestament" ? "active" : ""}
          onClick={() => setActiveTestament("oldTestament")}
        >
          Old Testament
          <span>10 KJV Verses</span>
        </button>

        <button
          type="button"
          className={activeTestament === "newTestament" ? "active" : ""}
          onClick={() => setActiveTestament("newTestament")}
        >
          New Testament
          <span>10 KJV Verses</span>
        </button>
      </div>

      <div className="mfb-verses-grid">
        {verses.map((item, index) => (
          <article className="mfb-verse-card" key={item.reference}>
            <span className="mfb-verse-number">
              {activeTestament === "oldTestament" ? index + 1 : index + 11}
            </span>
            <div>
              <h3>{item.reference}</h3>
              <p>“{item.verse}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function MissionFaithBeliefsPage() {
  return (
    <main className="mfb-page">
      {/* HERO */}
      <section className="mfb-hero">
        <div className="mfb-hero-decoration mfb-hero-decoration-one" />
        <div className="mfb-hero-decoration mfb-hero-decoration-two" />

        <div className="mfb-container mfb-hero-content">
          <div className="mfb-hero-icon"><BookOpen size={30} /></div>
          <span className="mfb-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>
          <h1>Mission, Faith and Beliefs</h1>
          <p>
            Our Faith Is Founded on the Holy Bible and Our Hope Is in Jesus
            Christ.
          </p>

          <div className="mfb-hero-bottom">
            <span><BookOpen size={16} /> God's Word</span>
            <span><Cross size={16} /> Faith in Christ</span>
            <span><Heart size={16} /> Christian Living</span>
          </div>
        </div>
      </section>

      <div className="mfb-container">
        {/* WHAT WE BELIEVE */}
        <section className="mfb-intro-section">
          <div className="mfb-intro-side">
            <div className="mfb-intro-symbol"><BookText size={34} /></div>
            <span>OUR FOUNDATION</span>
            <h3>Faith Founded on God's Word</h3>
            <div className="mfb-intro-decoration">
              <Cross size={22} /><span /><Sparkles size={19} />
            </div>
          </div>

          <div className="mfb-intro-content">
            <span className="mfb-eyebrow">WHAT WE BELIEVE</span>
            <h2>Our Faith and Foundation</h2>

            <p>
              At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, the
              Holy Bible is the foundation of our faith, teaching, ministry and
              Christian living. We believe that God's Word is true and that it
              guides us in understanding His love, His will and His plan of
              salvation.
            </p>

            <p>
              Our faith is centred on Almighty God and the saving work of our
              Lord Jesus Christ. We believe that salvation is God's gift,
              received through faith in Jesus Christ, and that every believer
              is called to live a life of love, holiness, obedience and service.
            </p>
          </div>
        </section>

        {/* FUNDAMENTAL BELIEFS */}
        <section className="mfb-beliefs-section">
          <SectionHeading
            eyebrow="WHAT GUIDES OUR FAITH"
            title="Our Fundamental Biblical Beliefs"
            description="Ten foundational beliefs that guide our faith and Christian living."
          />

          <div className="mfb-beliefs-grid">
            {beliefs.map((belief, index) => {
              const Icon = belief.icon;

              return (
                <article className="mfb-belief-card" key={belief.title}>
                  <span className="mfb-belief-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mfb-belief-icon"><Icon size={23} /></span>
                  <h3>{belief.title}</h3>
                  <p>{belief.text}</p>
                  <span className="mfb-belief-line" />
                </article>
              );
            })}
          </div>
        </section>

        {/* RESPECT AND DIGNITY */}
        <section className="mfb-respect-section">
          <div className="mfb-respect-icon"><HeartHandshake size={29} /></div>
          <div>
            <span className="mfb-eyebrow">OUR CHRISTIAN APPROACH</span>
            <h2>Sharing Truth with Love and Respect</h2>
            <p>
              We also believe that every person should be treated with dignity,
              kindness and respect. Our ministry seeks to share biblical truth
              without hatred, discrimination, coercion or condemnation of
              people.
            </p>
          </div>
        </section>

        {/* FIRST VIDEO SECTION */}
        <section className="mfb-feature-row">
          <div className="mfb-feature-video">
            <VideoGallery
              videos={firstVideos}
              title="Faith and Beliefs Videos"
              subtitle="Biblical teachings and foundations of Christian faith."
            />
          </div>

          <div className="mfb-feature-content">
            <div className="mfb-feature-icon"><BookOpen size={27} /></div>
            <span className="mfb-eyebrow">THE WORD OF GOD</span>
            <h2>Built on the Truth of Scripture</h2>
            <p>
              The Holy Bible is the foundation for our faith, teaching,
              ministry and Christian living. God's Word guides us in
              understanding His love, His will and His plan of salvation.
            </p>
            <div className="mfb-feature-highlight">
              <BookText size={22} />
              <strong>
                Let the truth of God's Word guide our faith and daily lives.
              </strong>
            </div>
          </div>
        </section>

        {/* SECOND VIDEO SECTION */}
        <section className="mfb-feature-row mfb-feature-row-reverse">
          <div className="mfb-feature-video">
            <VideoGallery
              videos={secondVideos}
              title="More Faith and Beliefs Videos"
              subtitle="Growing in faith, hope and the knowledge of Christ."
            />
          </div>

          <div className="mfb-feature-content">
            <div className="mfb-feature-icon"><ShieldCheck size={27} /></div>
            <span className="mfb-eyebrow">LIVING BY FAITH</span>
            <h2>Faith Reflected Through Christian Living</h2>
            <p>
              Every believer is called to live a life of love, holiness,
              obedience and service. We seek to encourage Christian living
              through faith, forgiveness, kindness and fellowship.
            </p>
            <div className="mfb-service-tags">
              <span><Heart size={14} /> Love</span>
              <span><ShieldCheck size={14} /> Holiness</span>
              <span><Users size={14} /> Fellowship</span>
              <span><HandHeart size={14} /> Service</span>
            </div>
          </div>
        </section>

        {/* PRAYER CONTACTS */}
        <section className="mfb-prayer-contact-section" id="mfb-contact">
          <div className="mfb-prayer-contact-heading">
            <span className="mfb-eyebrow">WE ARE HERE FOR YOU</span>
            <h2>Need Prayer or Spiritual Support?</h2>
            <p>
              Reach out to our prayer team. We welcome your prayer requests
              and would be glad to stand with you in prayer.
            </p>
          </div>

          <div className="mfb-contact-groups">
            <PrayerContactGroup
              title="MOBILE NUMBER FOR PRAYER"
              icon={Phone}
            />
            <PrayerContactGroup
              title="CONTACT NUMBER FOR PRAYER"
              icon={MessageCircle}
            />
          </div>
        </section>

        {/* BIBLE VERSES */}
        <BibleVerseSection />

        {/* HEART-TOUCHING PRAYER */}
        <section className="mfb-prayer-section">
          <div className="mfb-prayer-top">
            <span className="mfb-prayer-symbol"><Heart size={26} /></span>
            <span className="mfb-eyebrow">A PRAYER FROM THE HEART</span>
          </div>

          <h2>A Heart-Touching Prayer for Faith and Spiritual Understanding</h2>

          <div className="mfb-prayer-divider">
            <span /><Cross size={19} /><span />
          </div>

          <div className="mfb-prayer-body">
            <p>
              Heavenly Father, thank You for giving us Your holy Word and
              revealing Your love through Jesus Christ. Please increase our
              faith and help us understand the truth of Scripture.
            </p>

            <p>
              Holy Spirit, guide us into truth and teach us to live according
              to God's Word. Remove confusion, pride and unbelief from our
              hearts. Help us to trust the Lord in every circumstance and to
              show our faith through love, kindness, forgiveness and obedience.
            </p>

            <p>
              Bless everyone who visits this page. May they grow in biblical
              knowledge, receive the assurance of salvation through Jesus
              Christ and remain faithful to You throughout their lives.
            </p>

            <p className="mfb-prayer-ending">
              In Jesus' precious name we pray. <strong>AMEN.</strong>
            </p>
          </div>

          <div className="mfb-prayer-footer">
            <Sparkles size={18} />
            <span>May your faith grow stronger in Jesus Christ.</span>
            <Sparkles size={18} />
          </div>
        </section>

        {/* FINAL CONTACT */}
        <section className="mfb-final-contact">
          <div className="mfb-final-contact-icon"><Users size={27} /></div>
          <div className="mfb-final-contact-text">
            <h2>Grow in Faith and Stay Connected in Prayer</h2>
            <p>You are welcome to contact us for prayer and encouragement.</p>
          </div>
          <a
            href="#mfb-contact"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("mfb-contact")?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
          >
            Contact Us <ArrowRight size={17} />
          </a>
        </section>
      </div>
    </main>
  );
}

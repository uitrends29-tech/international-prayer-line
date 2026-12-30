
import { useState } from "react";
import {
  BookOpen,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Heart,
  Cross,
  Sparkles,
  HandHeart,
  Video,
  ArrowRight,
  Brain,
  Users,
  Church,
} from "lucide-react";

import "../../styles/pages/prayerTower/PrayerAndCounsellingPage.css";

const contacts = [
  { number: "+918754054789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+919677486631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+918124013328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+918754685724", tel: "+918754685724", whatsapp: "918754685724" },
];

const firstVideos = [
  "TTLoYGCuNCo",
  "mEBMFvjZLgo",
  "s2ZWZL4rxps",
  "O1jGgzpWLLY",
];

const secondVideos = [
  "ajdtz6frO24",
  "VSVR9U6qB8s",
  "5sRG5rg7irM",
  "a27R4pf0iCg",
];

const counsellingAreas = [
  {
    title: "Personal Problems",
    text: "Encouragement for people facing fear, discouragement, loneliness and difficult decisions.",
    icon: Heart,
  },
  {
    title: "Family Problems",
    text: "Biblical guidance concerning love, forgiveness, patience, communication and unity.",
    icon: Users,
  },
  {
    title: "Marriage and Relationships",
    text: "Encouragement to build relationships based on respect, faithfulness and mutual understanding.",
    icon: HeartHandshake,
  },
  {
    title: "Sickness and Suffering",
    text: "Prayer and spiritual encouragement for sick people and their families.",
    icon: HandHeart,
  },
  {
    title: "Children and Youth",
    text: "Biblical encouragement concerning character, education, discipline and spiritual growth.",
    icon: Sparkles,
  },
  {
    title: "Financial Difficulties",
    text: "Prayer for wisdom, responsible decisions, provision and strength during financial hardship.",
    icon: ShieldCheck,
  },
  {
    title: "Spiritual Struggles",
    text: "Encouragement to overcome temptation, grow in faith and remain close to Jesus Christ.",
    icon: Cross,
  },
  {
    title: "Salvation and Christian Living",
    text: "Guidance concerning repentance, faith, forgiveness and following Christ.",
    icon: Church,
  },
];

const oldTestamentVerses = [
  {
    reference: "Psalm 23:1",
    verse: "The LORD is my shepherd; I shall not want.",
  },
  {
    reference: "Psalm 32:8",
    verse: "I will instruct thee and teach thee in the way which thou shalt go: I will guide thee with mine eye.",
  },
  {
    reference: "Psalm 34:18",
    verse: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  },
  {
    reference: "Psalm 46:1",
    verse: "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 55:22",
    verse: "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
  },
  {
    reference: "Psalm 119:105",
    verse: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "Proverbs 3:5–6",
    verse: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.\nIn all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Proverbs 15:22",
    verse: "Without counsel purposes are disappointed: but in the multitude of counsellors they are established.",
  },
  {
    reference: "Isaiah 26:3",
    verse: "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
  },
  {
    reference: "Isaiah 41:10",
    verse: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 11:28",
    verse: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "John 14:27",
    verse: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
  },
  {
    reference: "Romans 12:15",
    verse: "Rejoice with them that do rejoice, and weep with them that weep.",
  },
  {
    reference: "Romans 15:4",
    verse: "For whatsoever things were written aforetime were written for our learning, that we through patience and comfort of the scriptures might have hope.",
  },
  {
    reference: "1 Corinthians 10:13",
    verse: "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
  },
  {
    reference: "Galatians 6:2",
    verse: "Bear ye one another's burdens, and so fulfil the law of Christ.",
  },
  {
    reference: "Philippians 4:6–7",
    verse: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "James 1:5",
    verse: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  },
  {
    reference: "1 Peter 5:7",
    verse: "Casting all your care upon him; for he careth for you.",
  },
  {
    reference: "2 Corinthians 1:3–4",
    verse: "Blessed be God, even the Father of our Lord Jesus Christ, the Father of mercies, and the God of all comfort;\nWho comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble, by the comfort wherewith we ourselves are comforted of God.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="pac-video-grid">
      {videos.map((videoId, index) => (
        <a
          className="pac-video-card"
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          key={videoId}
          aria-label={`Watch prayer and counselling video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={`Prayer and counselling ministry video ${index + 1}`}
          />
          <span className="pac-video-play">
            <Video size={25} />
          </span>
        </a>
      ))}
    </div>
  );
}

function VideoContentRow({ videos, children, reverse = false }) {
  return (
    <div className={`pac-video-content-row ${reverse ? "pac-reverse" : ""}`}>
      <div className="pac-video-column">
        <VideoGrid videos={videos} />
      </div>
      <div className="pac-content-column">{children}</div>
    </div>
  );
}

function ContactSection() {
  return (
    <section className="pac-contact-section" id="prayer-counselling-contact">
      <div className="pac-section-heading">
        <span className="pac-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
        <h2>ONLINE PRAYER CONTACT</h2>
        <p>
          Connect with us for Prayer and Deliverance, and Prayer and Healing.
        </p>
      </div>

      <div className="pac-contact-topics">
        <div className="pac-contact-topic">
          <Cross size={23} />
          <h3>PRAYER AND DELIVERANCE -</h3>
        </div>
        <div className="pac-contact-topic">
          <Heart size={23} />
          <h3>PRAYER AND HEALING -</h3>
        </div>
      </div>

      <div className="pac-contact-grid">
        {contacts.map((contact) => (
          <div className="pac-contact-card" key={contact.number}>
            <div className="pac-contact-icon">
              <Phone size={20} />
            </div>
            <strong>{contact.number}</strong>
            <span>WhatsApp No.</span>
            <div className="pac-contact-actions">
              <a href={`tel:${contact.tel}`}>
                <Phone size={16} /> Call
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");
  const verses =
    activeTestament === "old" ? oldTestamentVerses : newTestamentVerses;

  return (
    <section className="pac-bible-section">
      <div className="pac-section-heading">
        <span className="pac-eyebrow">GUIDANCE FROM THE WORD OF GOD</span>
        <h2>20 IMPORTANT BIBLE VERSES – PRAYER AND COUNSELLING</h2>
      </div>

      <div className="pac-testament-tabs">
        <button
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          <BookOpen size={18} />
          Old Testament
          <span>10 Verses</span>
        </button>
        <button
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          <BookOpen size={18} />
          New Testament
          <span>10 Verses</span>
        </button>
      </div>

      <div className="pac-verses-grid">
        {verses.map((item, index) => (
          <article className="pac-verse-card" key={item.reference}>
            <div className="pac-verse-number">
              {activeTestament === "old" ? index + 1 : index + 11}
            </div>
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

export default function PrayerAndCounsellingPage() {
  return (
    <main className="pac-page">
      <section className="pac-hero">
        <div className="pac-hero-decoration pac-decoration-one" />
        <div className="pac-hero-decoration pac-decoration-two" />
        <div className="pac-hero-content">
          <span className="pac-hero-label">
            <HeartHandshake size={17} /> PRAYER TOWER 
          </span>
          <h1>OUR PRAYER AND COUNSELLING MINISTRY -</h1>
          <p>
            Finding Hope, Wisdom, Peace and Guidance Through Prayer and the Word
            of God.
          </p>
        </div>
      </section>

      <section className="pac-welcome pac-container">
        <div className="pac-welcome-icon">
          <HeartHandshake size={34} />
        </div>
        <div>
          <span className="pac-eyebrow">INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
          <h2>WELCOME TO OUR PRAYER AND COUNSELLING MINISTRY</h2>
          <p>
            Welcome to the Prayer and Counselling Ministry of{" "}
            <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>.
          </p>
          <p>
            Life is filled with different experiences. Sometimes we face
            situations that make us feel confused, anxious, discouraged or
            helpless. Family disagreements, personal struggles, sickness, grief,
            financial pressures and spiritual questions can place heavy burdens
            upon our hearts.
          </p>
          <p>
            During such times, people need someone who will listen with
            patience, care and understanding. Above all, they need the wisdom,
            comfort and guidance that come from God.
          </p>
          <p>
            Our Prayer and Counselling Ministry seeks to provide a caring
            environment where people can share their concerns, receive prayer
            and find encouragement through the teachings of the Holy Bible.
          </p>
          <p>
            We believe that prayer brings us into God's presence and that His
            Word provides wisdom for our daily lives. Our desire is to encourage
            people to seek the Lord, make wise decisions and grow stronger in
            faith.
          </p>
        </div>
      </section>

      <section className="pac-counselling-section pac-container">
        <div className="pac-section-heading">
          <span className="pac-eyebrow">CARE, PRAYER AND BIBLICAL ENCOURAGEMENT</span>
          <h2>OUR COUNSELLING SUPPORT</h2>
          <p>
            We seek to offer prayer and biblical encouragement in the following
            areas:
          </p>
        </div>

        <div className="pac-areas-grid">
          {counsellingAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <article className="pac-area-card" key={area.title}>
                <div className="pac-area-icon">
                  <Icon size={23} />
                </div>
                <span className="pac-area-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <VideoContentRow videos={firstVideos}>
        <span className="pac-eyebrow">LISTENING WITH CARE AND UNDERSTANDING</span>
        <h2>OUR COUNSELLING APPROACH</h2>
        <p>
          We seek to listen without unnecessary judgment, respond with
          compassion and encourage people through relevant biblical principles.
          Every person deserves dignity, patience and respect.
        </p>
        <p>
          Our counselling is spiritual and pastoral in nature. It does not
          replace professional medical, psychological, legal or financial
          advice. When a concern requires specialised help, we encourage people
          to contact appropriately qualified professionals.
        </p>
        <p>
          Information shared with our ministry should be treated responsibly
          and with respect for privacy. We encourage visitors not to disclose
          passwords, financial account details or unnecessary sensitive
          information.
        </p>
        <div className="pac-info-note">
          <ShieldCheck size={22} />
          <span>Compassion, dignity, respect and responsible support.</span>
        </div>
      </VideoContentRow>

      <VideoContentRow videos={secondVideos} reverse>
        <span className="pac-eyebrow">HOPE AND ENCOURAGEMENT THROUGH PRAYER</span>
        <h2>YOU ARE NOT ALONE</h2>
        <p>
          Dear friend, if your heart is burdened, do not hesitate to seek prayer
          and encouragement. God knows your circumstances, and you can approach
          Him through Jesus Christ.
        </p>
        <p>
          You are welcome to contact us and share the concern for which you
          would like prayer. We will seek to encourage you through prayer and
          the Word of God.
        </p>
        <p>
          May the Lord give you wisdom, peace and strength for every step ahead.
        </p>
        <a className="pac-prayer-link" href="#prayer-counselling-contact">
          Connect With Us <ArrowRight size={18} />
        </a>
      </VideoContentRow>

      <ContactSection />

      <BibleVerses />

      <section className="pac-prayer-section">
        <div className="pac-prayer-inner">
          <div className="pac-prayer-icon">
            <HandHeart size={32} />
          </div>
          <span className="pac-eyebrow">A PRAYER FOR EVERY BURDENED HEART</span>
          <h2>A HEART-TOUCHING PRAYER FOR PRAYER AND COUNSELLING</h2>

          <div className="pac-prayer-text">
            <p>
              Heavenly Father, we come before You in the name of Jesus Christ,
              the source of our hope and comfort.
            </p>
            <p>
              Lord, You know every burden carried by every person who needs
              prayer and counselling. You understand the pain that people cannot
              express in words and the struggles that they may be afraid to
              share.
            </p>
            <p>
              Please comfort the broken-hearted, strengthen the discouraged,
              guide those who are confused and give wisdom to those who are
              facing difficult decisions. Bring peace into troubled families
              and help people learn to forgive, communicate and love one
              another.
            </p>
            <p>
              Bless everyone who offers prayer and biblical encouragement
              through this ministry. Give them wisdom to listen carefully,
              speak gently and guide people responsibly.
            </p>
            <p>
              Lead those who need professional help to the right support. May
              every person discover the comfort of Your Word and grow closer to
              Jesus Christ.
            </p>
            <p>In His precious name we pray.</p>
            <strong>AMEN.</strong>
          </div>
        </div>
      </section>
    </main>
  );
}

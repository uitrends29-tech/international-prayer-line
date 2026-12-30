
import { useState } from "react";
import {
  BookOpen,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Cross,
  Sparkles,
  Video,
  ArrowRight,
  HandHeart,
  Crown,
  Sunrise,
} from "lucide-react";

import "../../styles/pages/prayerTower/ForgivenessOfSinsPage.css";

const contacts = [
  { number: "+918754054789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+919677486631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+918124013328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+918754685724", tel: "+918754685724", whatsapp: "918754685724" },
];

const firstVideos = [
  "ESZhJz4lNno",
  "7j9ktOS7kVg",
  "rIVuJ2YOF70",
  "NSAdKuLiMTQ",
];

const secondVideos = [
  "znKPogfjiLw",
  "dyC0ZDjD3zc",
  "hiI8JKJ13Ik",
  "k2XgVXFlPtM",
];

const salvationSteps = [
  {
    title: "Recognise Our Sins",
    text: "We must honestly acknowledge that we have sinned and need God's forgiveness. We should not justify our wrongdoing or blame others for our own sins.",
    icon: Heart,
  },
  {
    title: "Repent Sincerely",
    text: "Repentance means turning away from sin and turning towards God. It involves genuine sorrow for wrongdoing and a willingness, with God's help, to change our ways.",
    icon: Sunrise,
  },
  {
    title: "Believe in Jesus Christ",
    text: "We must believe that Jesus Christ is the Son of God, that He died for our sins and rose again. He alone is the Saviour and the way to the Father.",
    icon: Cross,
  },
  {
    title: "Receive Jesus as Lord and Saviour",
    text: "We must personally place our faith in Christ and surrender our lives to His lordship. Salvation is received through God's grace, not earned through human achievements.",
    icon: Crown,
  },
  {
    title: "Live a New Life",
    text: "After receiving Christ, we are called to walk in obedience, love, holiness and faith. Good works do not purchase salvation; they are the fruit of a life transformed by God's grace.",
    icon: Sparkles,
  },
  {
    title: "Grow in the Hope of Eternal Life",
    text: "Eternal life is God's promise to those who believe in His Son. We should continue trusting Christ, growing in His Word and living with hope in His promises.",
    icon: ShieldCheck,
  },
];

const oldTestamentVerses = [
  {
    reference: "Psalm 32:5",
    verse: "I acknowledged my sin unto thee, and mine iniquity have I not hid. I said, I will confess my transgressions unto the LORD; and thou forgavest the iniquity of my sin. Selah.",
  },
  {
    reference: "Psalm 51:10",
    verse: "Create in me a clean heart, O God; and renew a right spirit within me.",
  },
  {
    reference: "Psalm 86:5",
    verse: "For thou, Lord, art good, and ready to forgive; and plenteous in mercy unto all them that call upon thee.",
  },
  {
    reference: "Isaiah 1:18",
    verse: "Come now, and let us reason together, saith the LORD: though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
  },
  {
    reference: "Isaiah 43:25",
    verse: "I, even I, am he that blotteth out thy transgressions for mine own sake, and will not remember thy sins.",
  },
  {
    reference: "Isaiah 55:7",
    verse: "Let the wicked forsake his way, and the unrighteous man his thoughts: and let him return unto the LORD, and he will have mercy upon him; and to our God, for he will abundantly pardon.",
  },
  {
    reference: "Ezekiel 18:30",
    verse: "Therefore I will judge you, O house of Israel, every one according to his ways, saith the Lord GOD. Repent, and turn yourselves from all your transgressions; so iniquity shall not be your ruin.",
  },
  {
    reference: "Ezekiel 18:32",
    verse: "For I have no pleasure in the death of him that dieth, saith the Lord GOD: wherefore turn yourselves, and live ye.",
  },
  {
    reference: "Joel 2:13",
    verse: "And rend your heart, and not your garments, and turn unto the LORD your God: for he is gracious and merciful, slow to anger, and of great kindness, and repenteth him of the evil.",
  },
  {
    reference: "Micah 7:18",
    verse: "Who is a God like unto thee, that pardoneth iniquity, and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because he delighteth in mercy.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 4:17",
    verse: "From that time Jesus began to preach, and to say, Repent: for the kingdom of heaven is at hand.",
  },
  {
    reference: "Luke 19:10",
    verse: "For the Son of man is come to seek and to save that which was lost.",
  },
  {
    reference: "John 1:12",
    verse: "But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:",
  },
  {
    reference: "John 3:16",
    verse: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "Acts 3:19",
    verse: "Repent ye therefore, and be converted, that your sins may be blotted out, when the times of refreshing shall come from the presence of the Lord;",
  },
  {
    reference: "Acts 16:31",
    verse: "And they said, Believe on the Lord Jesus Christ, and thou shalt be saved, and thy house.",
  },
  {
    reference: "Romans 5:8",
    verse: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
  },
  {
    reference: "Romans 10:9",
    verse: "That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.",
  },
  {
    reference: "Ephesians 2:8–9",
    verse: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:\nNot of works, lest any man should boast.",
  },
  {
    reference: "1 John 5:11–12",
    verse: "And this is the record, that God hath given to us eternal life, and this life is in his Son.\nHe that hath the Son hath life; and he that hath not the Son of God hath not life.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="fos-video-grid">
      {videos.map((videoId, index) => (
        <a
          className="fos-video-card"
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          key={videoId}
          aria-label={`Watch forgiveness and salvation video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={`Forgiveness and salvation video ${index + 1}`}
          />
          <span className="fos-video-play">
            <Video size={25} />
          </span>
        </a>
      ))}
    </div>
  );
}

function VideoContentRow({ videos, children, reverse = false }) {
  return (
    <div className={`fos-video-content-row ${reverse ? "fos-reverse" : ""}`}>
      <div className="fos-video-column">
        <VideoGrid videos={videos} />
      </div>
      <div className="fos-content-column">{children}</div>
    </div>
  );
}

function SalvationSteps() {
  return (
    <section className="fos-steps-section fos-container">
      <div className="fos-section-heading">
        <span className="fos-eyebrow">THE WAY TO RECEIVE GOD'S GIFT</span>
        <h2>What Must We Do to Receive Salvation?</h2>
      </div>

      <div className="fos-steps-grid">
        {salvationSteps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article className="fos-step-card" key={step.title}>
              <span className="fos-step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="fos-step-icon">
                <Icon size={24} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="fos-contact-section" id="forgiveness-contact">
      <div className="fos-section-heading">
        <span className="fos-eyebrow">WE ARE READY TO PRAY WITH YOU</span>
        <h2>ONLINE PRAYER CONTACT</h2>
      </div>

      <div className="fos-contact-topics">
        <div className="fos-contact-topic">
          <Phone size={22} />
          <h3>PHONE CALL PRAYER SUPPORT NUMBER -</h3>
        </div>

        <div className="fos-contact-topic">
          <HeartHandshake size={22} />
          <h3>PHONE CALL PRAYER HELP NUMBER -</h3>
        </div>
      </div>

      <div className="fos-contact-grid">
        {contacts.map((contact) => (
          <div className="fos-contact-card" key={contact.number}>
            <div className="fos-contact-icon">
              <Phone size={20} />
            </div>
            <strong>{contact.number}</strong>
            <span>WhatsApp No.</span>

            <div className="fos-contact-actions">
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
    <section className="fos-bible-section">
      <div className="fos-section-heading">
        <span className="fos-eyebrow">GOD'S WORD ABOUT FORGIVENESS AND GRACE</span>
        <h2>20 Important Bible Verses About Repentance and Salvation (KJV)</h2>
      </div>

      <div className="fos-testament-tabs">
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

      <div className="fos-verses-grid">
        {verses.map((item, index) => (
          <article className="fos-verse-card" key={item.reference}>
            <div className="fos-verse-number">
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

function SalvationPrayer() {
  return (
    <section className="fos-prayer-section">
      <div className="fos-prayer-inner">
        <div className="fos-prayer-icon">
          <HandHeart size={32} />
        </div>

        <span className="fos-eyebrow">A PERSONAL PRAYER OF FAITH</span>
        <h2>A Prayer for Repentance and Salvation</h2>

        <div className="fos-prayer-text">
          <p>Heavenly Father,</p>

          <p>
            I come before You with a humble and repentant heart. I acknowledge
            that I have sinned against You and that I cannot save myself through
            my own efforts. I need Your mercy, forgiveness and grace.
          </p>

          <p>
            Lord Jesus Christ, I believe that You are the Son of God and that
            You died on the cross for my sins. I believe that You were buried
            and rose again. Please forgive my sins, cleanse my heart and make
            me a new person.
          </p>

          <p>
            I turn away from my sinful ways and surrender my life to You. Be the
            Lord of my thoughts, words, decisions and actions. Help me to obey
            Your Word, resist temptation and walk in holiness.
          </p>

          <p>
            Thank You for loving me, forgiving me and offering me eternal life.
            Give me the strength to follow You faithfully every day.
          </p>

          <p>In the precious name of Jesus Christ, I pray.</p>

          <strong>AMEN.</strong>
        </div>
      </div>
    </section>
  );
}

export default function ForgivenessOfSinsPage() {
  return (
    <main className="fos-page">
      <section className="fos-hero">
        <div className="fos-hero-decoration fos-decoration-one" />
        <div className="fos-hero-decoration fos-decoration-two" />

        <div className="fos-hero-content">
          <span className="fos-hero-label">
            <Cross size={17} /> PRAYER TOWER
          </span>
          <h1>FORGIVENESS OF SINS</h1>
          <p>
            Receive Forgiveness of Sins and Eternal Life Through Jesus Christ
          </p>
        </div>
      </section>

      <section className="fos-welcome fos-container">
        <div className="fos-welcome-icon">
          <HeartHandshake size={34} />
        </div>

        <div>
          <span className="fos-eyebrow">INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
          <h2>Receive Forgiveness of Sins and Eternal Life Through Jesus Christ</h2>

          <p>
            Salvation is the most important spiritual decision a person can
            make. It is God's gracious gift through Jesus Christ, by which we
            receive forgiveness of sins, reconciliation with our Heavenly
            Father and the promise of eternal life. The Bible clearly teaches
            that every human being needs salvation because all have sinned and
            fallen short of the glory of God.
          </p>

          <p>
            Sin is not merely a mistake or an outward action; it is anything
            that goes against God's holy will. Sin affects our thoughts, words,
            attitudes and actions. It separates us from God and prevents us from
            enjoying the relationship for which we were created. No amount of
            money, education, religious activity or good deeds can remove our
            sins. We need the saving grace of Jesus Christ.
          </p>

          <p>
            Because of His great love, God sent His only begotten Son into the
            world. Jesus lived a sinless life, willingly suffered and died on
            the cross for our sins, and rose again on the third day. His
            sacrifice provides the way for us to receive forgiveness and be
            reconciled to God. Through faith in Jesus Christ, we can become new
            creations and begin a transformed life.
          </p>
        </div>
      </section>

      <SalvationSteps />

      <VideoContentRow videos={firstVideos}>
        <span className="fos-eyebrow">THE LOVE AND MERCY OF GOD</span>
        <h2>God's Grace Is Available to Everyone</h2>

        <p>
          Dear friend, do not allow your past to prevent you from coming to
          Jesus. No matter how far you may feel you have gone, God's mercy is
          available to those who sincerely repent and turn to Him. The Lord
          desires that people come to repentance and receive His gift of
          salvation.
        </p>

        <p>
          At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
          encourage everyone to seek Jesus Christ personally, study the Holy
          Bible and grow in the assurance of God's saving grace.
        </p>

        <div className="fos-grace-note">
          <Heart size={22} />
          <span>God's mercy is available to those who sincerely repent and turn to Him.</span>
        </div>
      </VideoContentRow>

      <VideoContentRow videos={secondVideos} reverse>
        <span className="fos-eyebrow">A NEW LIFE THROUGH JESUS CHRIST</span>
        <h2>Come to Jesus Christ</h2>

        <p>
          Salvation is received through God's grace, not earned through human
          achievements. Through faith in Jesus Christ, we can receive
          forgiveness and begin a transformed life.
        </p>

        <p>
          We are called to walk in obedience, love, holiness and faith, growing
          in the Word of God and living with hope in His promises.
        </p>

        <a className="fos-prayer-link" href="#forgiveness-contact">
          Request Prayer Support <ArrowRight size={18} />
        </a>
      </VideoContentRow>

      <ContactSection />

      <BibleVerses />

      <SalvationPrayer />
    </main>
  );
}

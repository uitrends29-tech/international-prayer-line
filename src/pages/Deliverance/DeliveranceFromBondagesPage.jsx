
import { useState } from "react";
import {
  BookOpen,
  Cross,
  ShieldCheck,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  CheckCircle2,
} from "lucide-react";

import "../../styles/pages/deliverance/DeliveranceFromBondagesPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "JWSbTHLVbTM",
  "Iyb9DANp1y4",
  "wfHQ1lFt2Cg",
  "iWVP3oGXSv0",
];

const secondVideos = [
  "hLa3ZAKr4ds",
  "YUQR2Fp7VaE",
  "-qQ0hOrZE04",
  "jd9zrSn6hm0",
];

const prayerSupport = [
  "Spiritual fear, confusion and discouragement.",
  "Temptations and repeated patterns of sinful behaviour.",
  "Deception, false teachings and influences that lead people away from God's truth.",
  "Hatred, bitterness, unforgiveness and destructive relationships.",
  "Addictive habits and behaviours that control their lives.",
  "Spiritual weakness and loss of faith.",
  "Fear connected with evil spirits, darkness and spiritual oppression.",
  "A desire for spiritual protection, renewal and a closer walk with Jesus Christ.",
];

const freedomSteps = [
  {
    title: "Accept Jesus Christ",
    description:
      "Receive Him as your personal Saviour and Lord. Build your life upon His saving grace.",
  },
  {
    title: "Stand Firm in God's Word",
    description:
      "Read and obey the Holy Bible. God's truth helps us recognise deception and resist temptation.",
  },
  {
    title: "Put on the Armour of God",
    description:
      "Follow the teaching of Ephesians 6:10–18 and depend upon God's strength in every spiritual struggle.",
  },
  {
    title: "Continue in Prayer",
    description:
      "Pray regularly with faith, humility and thanksgiving. Seek God's guidance in every situation.",
  },
  {
    title: "Reject Sin and Temptation",
    description:
      "Turn away from destructive activities and choose a life of holiness, obedience and righteousness.",
  },
  {
    title: "Remain in Christian Fellowship",
    description:
      "Join a Bible-believing Christian community where you can receive prayer, encouragement and spiritual guidance.",
  },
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
    reference: "Psalm 34:7",
    text: "The angel of the LORD encampeth round about them that fear him, and delivereth them.",
  },
  {
    reference: "Psalm 46:1",
    text: "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 91:1",
    text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.",
  },
  {
    reference: "Psalm 91:2",
    text: "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
  },
  {
    reference: "Psalm 121:7",
    text: "The LORD shall preserve thee from all evil: he shall preserve thy soul.",
  },
  {
    reference: "Isaiah 41:13",
    text: "For I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.",
  },
  {
    reference: "Isaiah 54:17",
    text: "No weapon that is formed against thee shall prosper; and every tongue that shall rise against thee in judgment thou shalt condemn. This is the heritage of the servants of the LORD, and their righteousness is of me, saith the LORD.",
  },
  {
    reference: "Zechariah 4:6",
    text: "Then he answered and spake unto me, saying, This is the word of the LORD unto Zerubbabel, saying, Not by might, nor by power, but by my spirit, saith the LORD of hosts.",
  },
];

const newTestamentVerses = [
  {
    reference: "Luke 10:19",
    text: "Behold, I give unto you power to tread on serpents and scorpions, and over all the power of the enemy: and nothing shall by any means hurt you.",
  },
  {
    reference: "John 10:10",
    text: "The thief cometh not, but for to steal, and to kill, and to destroy: I am come that they might have life, and that they might have it more abundantly.",
  },
  {
    reference: "Romans 8:31",
    text: "What shall we then say to these things? If God be for us, who can be against us?",
  },
  {
    reference: "Romans 8:37",
    text: "Nay, in all these things we are more than conquerors through him that loved us.",
  },
  {
    reference: "2 Corinthians 10:4",
    text: "(For the weapons of our warfare are not carnal, but mighty through God to the pulling down of strong holds;)",
  },
  {
    reference: "Ephesians 6:11",
    text: "Put on the whole armour of God, that ye may be able to stand against the wiles of the devil.",
  },
  {
    reference: "Ephesians 6:12",
    text: "For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places.",
  },
  {
    reference: "Colossians 1:13",
    text: "Who hath delivered us from the power of darkness, and hath translated us into the kingdom of his dear Son:",
  },
  {
    reference: "James 4:7",
    text: "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
  },
  {
    reference: "1 John 4:4",
    text: "Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="bond-video-grid">
      {videos.map((video, index) => (
        <a
          className="bond-video-card"
          href={`https://youtu.be/${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch YouTube video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`YouTube video ${index + 1}`}
            loading="lazy"
          />
          <span className="bond-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="bond-contact-numbers">
      {contacts.map((number) => (
        <div className="bond-contact-number" key={number}>
          <span>{number}</span>
          <div className="bond-contact-actions">
            <a href={`tel:${number}`} aria-label={`Call ${number}`}>
              <Phone size={16} />
              Call
            </a>
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp ${number}`}
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function VerseList({ verses, startNumber }) {
  return (
    <div className="bond-verses-list">
      {verses.map((verse, index) => (
        <article className="bond-verse-card" key={verse.reference}>
          <span className="bond-verse-number">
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

export default function DeliveranceFromBondagesPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  return (
    <main className="bond-page">
      <section className="bond-hero">
        <div className="bond-hero-decoration bond-decoration-one" />
        <div className="bond-hero-decoration bond-decoration-two" />

        <div className="bond-container bond-hero-content">
          <span className="bond-eyebrow">DELIVERANCE</span>

          <h1>DELIVERANCE FROM BONDAGES OF THE DEVIL</h1>

          <h2>
            FREEDOM FROM THE POWERS OF DARKNESS AND THE DECEPTIONS OF THE
            DEVIL THROUGH JESUS CHRIST
          </h2>

          <div className="bond-hero-icon">
            <ShieldCheck size={42} />
          </div>
        </div>
      </section>

      <section className="bond-section">
        <div className="bond-container">
          <div className="bond-intro">
            <div className="bond-section-heading">
              <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
              <h2>DELIVERANCE FROM BONDAGES OF THE DEVIL</h2>
              <div className="bond-heading-line" />
            </div>

            <p>
              The Bible teaches us that every believer must remain spiritually
              alert and stand firm in the truth of God's Word. Satan seeks to
              deceive, tempt and discourage people, drawing them away from the
              love, truth and purpose of God. But our confidence is in Jesus
              Christ, who came to destroy the works of the devil and bring
              salvation to humanity.
            </p>

            <p>
              Many people experience spiritual struggles through temptation,
              fear, deception, discouragement, destructive habits and
              influences that weaken their faith. Some feel trapped in
              repeated patterns of sin, while others struggle to find peace
              and confidence in their Christian journey.
            </p>

            <p>
              At <strong>GOD’S FAMILY</strong>, we believe that Jesus Christ is
              our Saviour, Deliverer and eternal hope. Our ministry offers
              prayer and biblical encouragement for people who desire freedom
              from spiritual bondage and a stronger relationship with God.
            </p>
          </div>
        </div>
      </section>

      <section className="bond-section bond-support-section">
        <div className="bond-container">
          <div className="bond-section-heading">
            <span>PRAYER AND BIBLICAL ENCOURAGEMENT</span>
            <h2>OUR PRAYER SUPPORT FOR SPIRITUAL DELIVERANCE</h2>
            <div className="bond-heading-line" />
          </div>

          <h3 className="bond-subheading">
            We pray for people who are struggling with:
          </h3>

          <div className="bond-support-grid">
            {prayerSupport.map((item, index) => (
              <article className="bond-support-card" key={item}>
                <span className="bond-card-icon">
                  <HeartHandshake size={23} />
                </span>
                <p>{item}</p>
                <span className="bond-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bond-section">
        <div className="bond-container">
          <div className="bond-section-heading">
            <span>FAITH IN JESUS CHRIST</span>
            <h2>HOW CAN WE STAND AGAINST THE POWERS OF DARKNESS?</h2>
            <div className="bond-heading-line" />
          </div>

          <div className="bond-steps-grid">
            {freedomSteps.map((step, index) => (
              <article className="bond-step-card" key={step.title}>
                <span className="bond-step-number">{index + 1}</span>
                <div className="bond-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <CheckCircle2 className="bond-step-check" size={22} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bond-section bond-encouragement-section">
        <div className="bond-container">
          <div className="bond-encouragement">
            <div className="bond-encouragement-icon">
              <Cross size={34} />
            </div>

            <p>
              Dear brother or sister, never allow fear to control your life.
              The devil is not greater than God, and darkness cannot overcome
              the light of Jesus Christ. Keep your faith in the Lord, remain
              rooted in His Word and depend on the strength of the Holy Spirit.
            </p>

            <p>
              We do not encourage harmful rituals, threats, accusations or
              attempts to identify other people as agents of evil. If fear,
              disturbing experiences or emotional distress are affecting your
              daily life, appropriate medical and professional support is
              also important.
            </p>

            <strong>
              GOD’S FAMILY invites you to seek prayer support for spiritual
              freedom, protection, renewed faith and strength to live a
              victorious Christian life through Jesus Christ.
            </strong>
          </div>
        </div>
      </section>

      <section className="bond-contact-section">
        <div className="bond-container">
          <div className="bond-contact-panel">
            <div className="bond-contact-icon">
              <HandHeart size={38} />
            </div>

            <div className="bond-contact-heading">
              <h2>ONLINE PRAYER REQUEST -</h2>
              <span>WhatsApp No.</span>
            </div>

            <ContactNumbers />

            <div className="bond-contact-secondary">
              <h2>ONLINE PRAYER REQUEST NUMBER -</h2>
              <span>WhatsApp No.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bond-section bond-video-section">
        <div className="bond-container">
          <div className="bond-video-layout">
            <div className="bond-video-side">
              <div className="bond-section-heading bond-left-heading">
                <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
                <h2>DELIVERANCE FROM BONDAGES OF THE DEVIL</h2>
                <div className="bond-heading-line" />
              </div>

              <VideoGrid videos={firstVideos} />
            </div>

            <div className="bond-video-text">
              <p>
                The Bible teaches us that every believer must remain
                spiritually alert and stand firm in the truth of God's Word.
                Satan seeks to deceive, tempt and discourage people, drawing
                them away from the love, truth and purpose of God. But our
                confidence is in Jesus Christ, who came to destroy the works
                of the devil and bring salvation to humanity.
              </p>

              <p>
                Many people experience spiritual struggles through temptation,
                fear, deception, discouragement, destructive habits and
                influences that weaken their faith. Some feel trapped in
                repeated patterns of sin, while others struggle to find peace
                and confidence in their Christian journey.
              </p>
            </div>
          </div>

          <div className="bond-video-layout bond-video-layout-reverse">
            <div className="bond-video-text">
              <p>
                At <strong>GOD’S FAMILY</strong>, we believe that Jesus Christ
                is our Saviour, Deliverer and eternal hope. Our ministry offers
                prayer and biblical encouragement for people who desire
                freedom from spiritual bondage and a stronger relationship
                with God.
              </p>

              <p>
                Dear brother or sister, never allow fear to control your life.
                The devil is not greater than God, and darkness cannot overcome
                the light of Jesus Christ. Keep your faith in the Lord, remain
                rooted in His Word and depend on the strength of the Holy
                Spirit.
              </p>
            </div>

            <div className="bond-video-side">
              <div className="bond-section-heading bond-left-heading">
                <span>PRAYER SUPPORT FOR SPIRITUAL DELIVERANCE</span>
                <h2>FREEDOM THROUGH JESUS CHRIST</h2>
                <div className="bond-heading-line" />
              </div>

              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </div>
      </section>

      <section className="bond-section bond-bible-section">
        <div className="bond-container">
          <div className="bond-section-heading">
            <span>
              <BookOpen size={18} /> HOLY BIBLE VERSES – KJV
            </span>
            <h2>GOD’S WORD</h2>
            <div className="bond-heading-line" />
          </div>

          <div className="bond-testament-tabs">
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

          {activeTestament === "old" ? (
            <VerseList verses={oldTestamentVerses} startNumber={1} />
          ) : (
            <VerseList verses={newTestamentVerses} startNumber={11} />
          )}
        </div>
      </section>

      <section className="bond-section bond-prayer-section">
        <div className="bond-container">
          <div className="bond-prayer-card">
            <div className="bond-prayer-icon">
              <HandHeart size={34} />
            </div>

            <div className="bond-section-heading">
              <span>PRAYER</span>
              <h2>
                OUR HEARTFELT PRAYER FOR DELIVERANCE FROM THE BONDAGES OF THE
                DEVIL
              </h2>
              <div className="bond-heading-line" />
            </div>

            <div className="bond-prayer-content">
              <p>
                Heavenly Father, Almighty God, we come before Your holy
                presence in the precious and powerful name of our Lord Jesus
                Christ.
              </p>

              <p>
                Father, we pray for everyone who is struggling with spiritual
                fear, temptation, deception, discouragement and every form of
                bondage that is drawing them away from You.
              </p>

              <p>
                Lord Jesus, strengthen their faith and help them stand firmly
                upon Your Word. Deliver them from sinful habits, destructive
                influences, false teachings and every form of deception. Give
                them wisdom to recognise what is wrong and courage to choose
                what is right.
              </p>

              <p>
                Father, remove fear and confusion from their hearts. Fill
                their homes with love, peace, unity and faith. Protect their
                families and help them remain faithful to You.
              </p>

              <p>
                Holy Spirit, strengthen us in our inner lives. Teach us to
                resist temptation, forgive others, love our neighbours and
                walk in righteousness. Help us put on the whole armour of God
                and remain steadfast in faith.
              </p>

              <p>
                May every person who seeks You experience the comfort of Your
                presence, the freedom of Your grace and the hope of salvation
                through Jesus Christ.
              </p>

              <p>
                In the mighty and victorious name of our Lord Jesus Christ,
                we pray. Amen.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

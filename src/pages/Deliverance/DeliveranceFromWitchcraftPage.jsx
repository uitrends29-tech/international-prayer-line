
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

import "../../styles/pages/deliverance/DeliveranceFromWitchcraftPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "I7r_ap5IOQ8",
  "ZEnPgNVYTWs",
  "gzYRic_TxSw",
  "hdSuPnX-eyw",
];

const secondVideos = [
  "mInS3hh1UCU",
  "1HCvNj7_QK8",
  "oyKjqbBhRbk",
  "CHPJ01hgp3w",
];

const prayerSupport = [
  "Have participated in witchcraft, black magic or occult practices and desire to turn away from them.",
  "Are involved in divination, fortune-telling, sorcery or other forbidden spiritual practices.",
  "Feel frightened by curses, spells or threats connected with occult beliefs.",
  "Are struggling with superstitious fears and spiritual confusion.",
  "Want to remove occult objects or practices from their lives in accordance with their Christian faith.",
  "Desire to dedicate their homes and families to the Lord Jesus Christ.",
  "Need courage to leave harmful spiritual groups or practices.",
];

const freedomSteps = [
  {
    title: "Turn to God",
    description:
      "Place your trust in the Lord, who alone deserves worship and obedience.",
  },
  {
    title: "Reject Occult Practices",
    description:
      "Make a sincere decision to leave witchcraft, divination, sorcery and every practice forbidden by God's Word.",
  },
  {
    title: "Receive Jesus Christ",
    description:
      "Believe in Him, seek His forgiveness and commit your life to following Him.",
  },
  {
    title: "Stand on God's Word",
    description:
      "Read the Bible and remember that the Lord is your refuge, strength and protector.",
  },
  {
    title: "Pray Without Fear",
    description:
      "Bring your concerns before God and seek the encouragement of mature Christian believers.",
  },
  {
    title: "Live in Faith",
    description:
      "Do not allow threats, accusations or superstitions to control your decisions or destroy your peace.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Exodus 20:3",
    text: "Thou shalt have no other gods before me.",
  },
  {
    reference: "Deuteronomy 18:10",
    text: "There shall not be found among you any one that maketh his son or his daughter to pass through the fire, or that useth divination, or an observer of times, or an enchanter, or a witch,",
  },
  {
    reference: "Deuteronomy 18:11",
    text: "Or a charmer, or a consulter with familiar spirits, or a wizard, or a necromancer.",
  },
  {
    reference: "Deuteronomy 18:12",
    text: "For all that do these things are an abomination unto the LORD: and because of these abominations the LORD thy God doth drive them out from before thee.",
  },
  {
    reference: "1 Samuel 12:24",
    text: "Only fear the LORD, and serve him in truth with all your heart: for consider how great things he hath done for you.",
  },
  {
    reference: "2 Kings 17:13",
    text: "Yet the LORD testified against Israel, and against Judah, by all the prophets, and by all the seers, saying, Turn ye from your evil ways, and keep my commandments and my statutes, according to all the law which I commanded your fathers, and which I sent to you by my servants the prophets.",
  },
  {
    reference: "Psalm 27:1",
    text: "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
  },
  {
    reference: "Psalm 91:2",
    text: "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
  },
  {
    reference: "Isaiah 8:19",
    text: "And when they shall say unto you, Seek unto them that have familiar spirits, and unto wizards that peep, and that mutter: should not a people seek unto their God? for the living to the dead?",
  },
  {
    reference: "Isaiah 54:17",
    text: "No weapon that is formed against thee shall prosper; and every tongue that shall rise against thee in judgment thou shalt condemn. This is the heritage of the servants of the LORD, and their righteousness is of me, saith the LORD.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 4:10",
    text: "Then saith Jesus unto him, Get thee hence, Satan: for it is written, Thou shalt worship the Lord thy God, and him only shalt thou serve.",
  },
  {
    reference: "Luke 10:19",
    text: "Behold, I give unto you power to tread on serpents and scorpions, and over all the power of the enemy: and nothing shall by any means hurt you.",
  },
  {
    reference: "John 8:36",
    text: "If the Son therefore shall make you free, ye shall be free indeed.",
  },
  {
    reference: "Acts 8:22",
    text: "Repent therefore of this thy wickedness, and pray God, if perhaps the thought of thine heart may be forgiven thee.",
  },
  {
    reference: "Acts 19:18",
    text: "And many that believed came, and confessed, and shewed their deeds.",
  },
  {
    reference: "Acts 19:19",
    text: "Many of them also which used curious arts brought their books together, and burned them before all men: and they counted the price of them, and found it fifty thousand pieces of silver.",
  },
  {
    reference: "Romans 8:31",
    text: "What shall we then say to these things? If God be for us, who can be against us?",
  },
  {
    reference: "1 Corinthians 10:21",
    text: "Ye cannot drink the cup of the Lord, and the cup of devils: ye cannot be partakers of the Lord's table, and of the table of devils.",
  },
  {
    reference: "Ephesians 6:11",
    text: "Put on the whole armour of God, that ye may be able to stand against the wiles of the devil.",
  },
  {
    reference: "1 John 4:4",
    text: "Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="witch-video-grid">
      {videos.map((video, index) => (
        <a
          className="witch-video-card"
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
          <span className="witch-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="witch-contact-numbers">
      {contacts.map((number) => (
        <div className="witch-contact-number" key={number}>
          <span>{number}</span>
          <div className="witch-contact-actions">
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

function VerseList({ verses, startNumber = 1 }) {
  return (
    <div className="witch-verses-list">
      {verses.map((verse, index) => (
        <article className="witch-verse-card" key={verse.reference}>
          <span className="witch-verse-number">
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

export default function DeliveranceFromWitchcraftPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  return (
    <main className="witch-page">
      <section className="witch-hero">
        <div className="witch-hero-decoration witch-decoration-one" />
        <div className="witch-hero-decoration witch-decoration-two" />

        <div className="witch-container witch-hero-content">
          <span className="witch-eyebrow">
            DELIVERANCE
          </span>

          <h1>DELIVERANCE FROM WITCHCRAFT</h1>

          <h2>
            FREEDOM FROM WITCHCRAFT, BLACK MAGIC, DIVINATION AND SORCERY
            THROUGH JESUS CHRIST
          </h2>

          <div className="witch-hero-icon">
            <ShieldCheck size={42} />
          </div>
        </div>
      </section>

      <section className="witch-section">
        <div className="witch-container">
          <div className="witch-intro">
            <div className="witch-section-heading">
              <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
              <h2>DELIVERANCE FROM WITCHCRAFT</h2>
              <div className="witch-heading-line" />
            </div>

            <p>
              The Holy Bible teaches us to seek the living God and reject every
              practice that attempts to obtain supernatural guidance or power
              apart from Him. Witchcraft, black magic, divination, sorcery and
              occult practices are contrary to the biblical call to trust in
              the Lord alone.
            </p>

            <p>
              Many people experience fear and anxiety because they believe
              that someone has performed witchcraft or black magic against
              them. Some become troubled by superstitions, occult traditions,
              fortune-telling or spiritual threats. Such fears can affect
              their peace, family relationships and daily lives.
            </p>

            <p>
              At <strong>GOD’S FAMILY</strong>, we encourage everyone to place
              their confidence in Jesus Christ rather than live under the
              control of fear. Our ministry offers prayer and biblical
              encouragement for people who wish to turn away from occult
              practices, reject superstition and grow in faith in the one
              true God.
            </p>
          </div>
        </div>
      </section>

      <section className="witch-section witch-support-section">
        <div className="witch-container">
          <div className="witch-section-heading">
            <span>PRAYER AND BIBLICAL ENCOURAGEMENT</span>
            <h2>OUR PRAYER SUPPORT</h2>
            <div className="witch-heading-line" />
          </div>

          <h3 className="witch-subheading">We pray for people who:</h3>

          <div className="witch-support-grid">
            {prayerSupport.map((item, index) => (
              <article className="witch-support-card" key={item}>
                <span className="witch-card-icon">
                  <HeartHandshake size={23} />
                </span>
                <p>{item}</p>
                <span className="witch-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="witch-section witch-steps-section">
        <div className="witch-container">
          <div className="witch-section-heading">
            <span>FAITH IN JESUS CHRIST</span>
            <h2>HOW CAN WE FIND FREEDOM THROUGH JESUS CHRIST?</h2>
            <div className="witch-heading-line" />
          </div>

          <div className="witch-steps-grid">
            {freedomSteps.map((step, index) => (
              <article className="witch-step-card" key={step.title}>
                <span className="witch-step-number">{index + 1}</span>
                <div className="witch-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <CheckCircle2 className="witch-step-check" size={22} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="witch-section witch-encouragement-section">
        <div className="witch-container">
          <div className="witch-encouragement">
            <div className="witch-encouragement-icon">
              <Cross size={34} />
            </div>
            <p>
              Dear friend, Jesus Christ calls us to live by faith, not by fear.
              Do not accuse, threaten or harm anyone because of a suspicion of
              witchcraft. If you are experiencing severe fear, distress or
              sleeplessness, seek appropriate professional support as well as
              spiritual encouragement.
            </p>
            <strong>
              GOD’S FAMILY welcomes your prayer requests. Let us pray together
              for freedom from fear, a renewed mind and a life fully dedicated
              to Jesus Christ.
            </strong>
          </div>
        </div>
      </section>

      <section className="witch-contact-section">
        <div className="witch-container">
          <div className="witch-contact-panel">
            <div className="witch-contact-icon">
              <HandHeart size={38} />
            </div>

            <div className="witch-contact-heading">
              <h2>ONLINE HEALING PRAYER -</h2>
              <span>WhatsApp No.</span>
            </div>

            <ContactNumbers />
          </div>
        </div>
      </section>

      <section className="witch-section witch-video-section">
        <div className="witch-container">
          <div className="witch-video-layout">
            <div className="witch-video-side">
              <div className="witch-section-heading witch-left-heading">
                <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
                <h2>DELIVERANCE FROM WITCHCRAFT</h2>
                <div className="witch-heading-line" />
              </div>
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="witch-video-text">
              <p>
                The Holy Bible teaches us to seek the living God and reject
                every practice that attempts to obtain supernatural guidance
                or power apart from Him. Witchcraft, black magic, divination,
                sorcery and occult practices are contrary to the biblical call
                to trust in the Lord alone.
              </p>
              <p>
                Many people experience fear and anxiety because they believe
                that someone has performed witchcraft or black magic against
                them. Some become troubled by superstitions, occult traditions,
                fortune-telling or spiritual threats. Such fears can affect
                their peace, family relationships and daily lives.
              </p>
            </div>
          </div>

          <div className="witch-video-layout witch-video-layout-reverse">
            <div className="witch-video-text">
              <p>
                At <strong>GOD’S FAMILY</strong>, we encourage everyone to
                place their confidence in Jesus Christ rather than live under
                the control of fear. Our ministry offers prayer and biblical
                encouragement for people who wish to turn away from occult
                practices, reject superstition and grow in faith in the one
                true God.
              </p>
              <p>
                Dear friend, Jesus Christ calls us to live by faith, not by
                fear. Do not accuse, threaten or harm anyone because of a
                suspicion of witchcraft. If you are experiencing severe fear,
                distress or sleeplessness, seek appropriate professional
                support as well as spiritual encouragement.
              </p>
            </div>

            <div className="witch-video-side">
              <div className="witch-section-heading witch-left-heading">
                <span>PRAYER SUPPORT</span>
                <h2>FREEDOM THROUGH JESUS CHRIST</h2>
                <div className="witch-heading-line" />
              </div>
              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </div>
      </section>

      <section className="witch-section witch-bible-section">
        <div className="witch-container">
          <div className="witch-section-heading">
            <span>
              <BookOpen size={18} /> HOLY BIBLE VERSES – KJV
            </span>
            <h2>GOD’S WORD BRINGS FAITH AND COURAGE</h2>
            <div className="witch-heading-line" />
          </div>

          <div className="witch-testament-tabs">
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

      <section className="witch-section witch-prayer-section">
        <div className="witch-container">
          <div className="witch-prayer-card">
            <div className="witch-prayer-icon">
              <HandHeart size={34} />
            </div>

            <div className="witch-section-heading">
              <span>PRAYER</span>
              <h2>OUR HEARTFELT PRAYER FOR DELIVERANCE FROM WITCHCRAFT</h2>
              <div className="witch-heading-line" />
            </div>

            <div className="witch-prayer-content">
              <p>
                Heavenly Father, Almighty God, we come before You in the mighty
                name of our Lord Jesus Christ.
              </p>

              <p>
                Father, we pray for everyone who is troubled by witchcraft,
                black magic, divination, sorcery, occult practices or fear of
                spiritual threats. Please fill their hearts with Your peace
                and strengthen their confidence in You.
              </p>

              <p>
                Lord, forgive those who have participated in practices
                contrary to Your Word. Give them a sincere heart of repentance
                and courage to leave every such practice behind.
              </p>

              <p>
                Protect families from fear, confusion, hatred and harmful
                superstitions. Help them to live in truth, love, wisdom and
                faith. Teach us not to accuse or harm others, but to show
                compassion and seek Your guidance.
              </p>

              <p>
                Lord Jesus, let Your Word guide our lives. Strengthen our
                faith, guard our hearts and help us remain faithful to You.
              </p>

              <p>
                We declare our trust in You alone, our refuge and our
                salvation.
              </p>

              <p>
                In the mighty name of Jesus Christ, we pray. Amen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="witch-final-contact">
        <div className="witch-container">
          <div className="witch-final-contact-content">
            <h2>ONLINE PRAYER HELP -</h2>
            <span>WhatsApp No.</span>
            <p>
              Contact INTERNATIONAL PRAYER LINE – GOD’S FAMILY for prayer
              support.
            </p>
            <ContactNumbers />
          </div>
        </div>
      </section>
    </main>
  );
}

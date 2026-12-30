
import { useState } from "react";
import {
  Heart,
  HeartHandshake,
  BookOpen,
  Cross,
  HandHeart,
  Users,
  Sparkles,
  Phone,
  MessageCircle,
  PlayCircle,
  Flame,
} from "lucide-react";

import "../../styles/pages/healing/SpiritualHealingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "I1YD6qQE84w",
  "HKjmL-Bt-xs",
  "aLcSbBHo7PA",
  "zzHZuroTZhY",
];

const secondVideos = [
  "XuDpfTAyPi4",
  "bLSFqNqseEs",
  "S6yidESpoVo",
  "M9EgOXkb6Jk",
];

const oldTestament = [
  {
    reference: "Psalm 19:7",
    text: "The law of the LORD is perfect, converting the soul: the testimony of the LORD is sure, making wise the simple.",
  },
  {
    reference: "Psalm 23:3",
    text: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
  },
  {
    reference: "Psalm 51:10",
    text: "Create in me a clean heart, O God; and renew a right spirit within me.",
  },
  {
    reference: "Psalm 73:26",
    text: "My flesh and my heart faileth: but God is the strength of my heart, and my portion for ever.",
  },
  {
    reference: "Psalm 119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "Proverbs 3:5–6",
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.\nIn all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Isaiah 40:31",
    text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
  },
  {
    reference: "Isaiah 57:15",
    text: "For thus saith the high and lofty One that inhabiteth eternity, whose name is Holy; I dwell in the high and holy place, with him also that is of a contrite and humble spirit, to revive the spirit of the humble, and to revive the heart of the contrite ones.",
  },
  {
    reference: "Jeremiah 24:7",
    text: "And I will give them an heart to know me, that I am the LORD: and they shall be my people, and I will be their God: for they shall return unto me with their whole heart.",
  },
  {
    reference: "Ezekiel 36:26",
    text: "A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh.",
  },
];

const newTestament = [
  {
    reference: "John 3:3",
    text: "Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God.",
  },
  {
    reference: "John 4:14",
    text: "But whosoever drinketh of the water that I shall give him shall never thirst; but the water that I shall give him shall be in him a well of water springing up into everlasting life.",
  },
  {
    reference: "John 6:63",
    text: "It is the spirit that quickeneth; the flesh profiteth nothing: the words that I speak unto you, they are spirit, and they are life.",
  },
  {
    reference: "Romans 8:6",
    text: "For to be carnally minded is death; but to be spiritually minded is life and peace.",
  },
  {
    reference: "Romans 12:2",
    text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
  },
  {
    reference: "1 Corinthians 6:19",
    text: "What? know ye not that your body is the temple of the Holy Ghost which is in you, which ye have of God, and ye are not your own?",
  },
  {
    reference: "Galatians 5:22–23",
    text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,\nMeekness, temperance: against such there is no law.",
  },
  {
    reference: "Ephesians 3:16",
    text: "That he would grant you, according to the riches of his glory, to be strengthened with might by his Spirit in the inner man;",
  },
  {
    reference: "Ephesians 6:10",
    text: "Finally, my brethren, be strong in the Lord, and in the power of his might.",
  },
  {
    reference: "2 Corinthians 5:17",
    text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.",
  },
];

const spiritualGrowth = [
  {
    number: "01",
    icon: BookOpen,
    title: "Through the Word of God",
    text: "Read, study and meditate upon the Holy Bible regularly. God's Word teaches us the truth and guides our daily lives.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Through Prayer",
    text: "Develop a personal relationship with God through sincere and regular prayer. Speak to Him with faith, thanksgiving and humility.",
  },
  {
    number: "03",
    icon: Cross,
    title: "Through Repentance and Forgiveness",
    text: "Acknowledge your mistakes, turn away from sin and seek God's forgiveness. Receive His grace and make a sincere effort to live according to His Word.",
  },
  {
    number: "04",
    icon: Flame,
    title: "Through the Holy Spirit",
    text: "Seek the guidance, wisdom and strength of the Holy Spirit to live a life that pleases God.",
  },
  {
    number: "05",
    icon: Users,
    title: "Through Christian Fellowship",
    text: "Join prayer meetings, Bible study groups and fellowship with believers who encourage spiritual growth.",
  },
  {
    number: "06",
    icon: HandHeart,
    title: "Through a Life of Love and Service",
    text: "Demonstrate Christ's love through kindness, forgiveness, humility, compassion and service to others.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="spiritual-video-grid">
      {videos.map((video, index) => (
        <a
          className="spiritual-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch spiritual healing video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Spiritual healing video ${index + 1}`}
            loading="lazy"
          />
          <span className="spiritual-video-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="spiritual-contact-grid">
      {contacts.map((number) => {
        const phone = number.replace(/\s/g, "");

        return (
          <div className="spiritual-contact-card" key={phone}>
            <span>{number}</span>

            <div className="spiritual-contact-actions">
              <a href={`tel:${phone}`} aria-label={`Call ${number}`}>
                <Phone size={16} />
                Call
              </a>

              <a
                href={`https://wa.me/${phone.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function SpiritualHealingPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old" ? oldTestament : newTestament;

  return (
    <main className="spiritual-healing-page">

      {/* HERO */}
      <section className="spiritual-hero">
        <div className="spiritual-hero-circle spiritual-circle-one" />
        <div className="spiritual-hero-circle spiritual-circle-two" />

        <div className="spiritual-container spiritual-hero-content">
          <span className="spiritual-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h1>SPIRITUAL HEALING</h1>

          <h2>
            RESTORATION OF FAITH, RENEWAL OF THE HEART AND SPIRITUAL
            STRENGTH
          </h2>

          <div className="spiritual-hero-divider" />

          <Sparkles size={43} />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="spiritual-section">
        <div className="spiritual-container spiritual-intro-layout">

          <div className="spiritual-intro-art">
            <div className="spiritual-intro-icon">
              <Cross size={57} />
            </div>
            <h2>SPIRITUAL HEALING</h2>
            <span>GOD’S FAMILY</span>
          </div>

          <div className="spiritual-intro-content">
            <p>
              Spiritual health is an important part of a meaningful
              Christian life. Just as our physical bodies need nourishment
              and our minds need encouragement, our spiritual lives need
              the Word of God, prayer, faith, fellowship and the presence
              of the Holy Spirit.
            </p>

            <p>
              Sometimes people experience spiritual weakness because of
              disappointments, personal failures, sinful habits, painful
              experiences, worldly distractions or difficult circumstances.
              Some gradually lose interest in prayer, Bible reading and
              fellowship. Others may feel distant from God, burdened by
              guilt or discouraged in their Christian journey.
            </p>

            <p>
              But the good news is that God's mercy is available to
              everyone who sincerely comes to Him. Our Heavenly Father is
              loving, forgiving and compassionate. He invites us to return
              to Him, receive His grace and walk in a renewed relationship
              with Him.
            </p>

            <p>
              At <strong>GOD’S FAMILY</strong>, our Spiritual Healing
              Ministry is dedicated to praying for people who desire
              spiritual restoration, stronger faith and a deeper
              relationship with God.
            </p>
          </div>

        </div>
      </section>

      {/* SPIRITUAL RESTORATION MINISTRY */}
      <section className="spiritual-ministry-section">
        <div className="spiritual-container">

          <div className="spiritual-section-heading">
            <span className="spiritual-eyebrow">GOD’S FAMILY</span>
            <h2>OUR SPIRITUAL HEALING AND RESTORATION MINISTRY</h2>
            <div className="spiritual-heading-line" />
          </div>

          <p className="spiritual-list-intro">
            We offer prayer support and biblical encouragement for:
          </p>

          <div className="spiritual-support-list">
            {[
              "People who feel spiritually weak or discouraged.",
              "Those who have lost interest in prayer and Bible reading.",
              "People who desire forgiveness, repentance and a renewed life.",
              "Those struggling with sinful habits and spiritual temptations.",
              "People who feel distant from God.",
              "Those who desire the guidance and power of the Holy Spirit.",
              "Christians who need strength to overcome spiritual challenges.",
              "Individuals who desire to grow in faith, holiness and righteousness.",
              "Families who want to establish a prayerful Christian life.",
            ].map((item, index) => (
              <div className="spiritual-support-item" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HOW TO GROW SPIRITUALLY STRONG */}
      <section className="spiritual-growth-section">
        <div className="spiritual-container">

          <div className="spiritual-section-heading">
            <span className="spiritual-eyebrow">FAITH AND DAILY LIFE</span>
            <h2>HOW CAN WE GROW SPIRITUALLY STRONG?</h2>
            <div className="spiritual-heading-line" />
          </div>

          <div className="spiritual-growth-grid">
            {spiritualGrowth.map((item) => {
              const Icon = item.icon;

              return (
                <article className="spiritual-growth-card" key={item.number}>
                  <span className="spiritual-growth-number">
                    {item.number}
                  </span>

                  <div className="spiritual-growth-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* ENCOURAGEMENT */}
      <section className="spiritual-encouragement-section">
        <div className="spiritual-container">

          <div className="spiritual-encouragement-card">
            <div className="spiritual-encouragement-icon">
              <HeartHandshake size={38} />
            </div>

            <p>
              Dear brother or sister, never believe that your spiritual
              failures are greater than God's mercy. No matter how far you
              feel you have wandered, you can turn towards Him with a
              sincere heart. Allow the Word of God to renew your mind,
              prayer to strengthen your faith and the Holy Spirit to guide
              your life.
            </p>

            <h3>
              GOD’S FAMILY welcomes you to seek prayer support for spiritual
              renewal, inner transformation and a stronger walk with the
              Lord Jesus Christ.
            </h3>
          </div>

        </div>
      </section>

      {/* TWO VIDEO GROUPS */}
      <section className="spiritual-video-section">
        <div className="spiritual-container">

          <div className="spiritual-section-heading">
            <span className="spiritual-eyebrow">GOD’S FAMILY</span>
            <h2>SPIRITUAL HEALING AND RESTORATION</h2>
            <div className="spiritual-heading-line" />
          </div>

          <div className="spiritual-video-row">
            <div className="spiritual-video-side">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="spiritual-video-content">
              <h3>OUR SPIRITUAL HEALING AND RESTORATION MINISTRY</h3>

              <p>
                At GOD’S FAMILY, our Spiritual Healing Ministry is
                dedicated to praying for people who desire spiritual
                restoration, stronger faith and a deeper relationship
                with God.
              </p>

              <p>
                We offer prayer support and biblical encouragement for
                people who feel spiritually weak or discouraged, those
                who desire forgiveness, repentance and a renewed life,
                and families who want to establish a prayerful Christian
                life.
              </p>
            </div>
          </div>

          <div className="spiritual-video-row spiritual-video-row-reverse">
            <div className="spiritual-video-content">
              <h3>HOW CAN WE GROW SPIRITUALLY STRONG?</h3>

              <p>
                Dear brother or sister, never believe that your spiritual
                failures are greater than God's mercy. No matter how far
                you feel you have wandered, you can turn towards Him with
                a sincere heart.
              </p>

              <p>
                Allow the Word of God to renew your mind, prayer to
                strengthen your faith and the Holy Spirit to guide your
                life.
              </p>
            </div>

            <div className="spiritual-video-side">
              <VideoGrid videos={secondVideos} />
            </div>
          </div>

        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="spiritual-verses-section">
        <div className="spiritual-container">

          <div className="spiritual-section-heading">
            <span className="spiritual-eyebrow">HOLY BIBLE VERSES – KJV</span>
            <h2>HOLY BIBLE VERSES</h2>
            <div className="spiritual-heading-line" />
          </div>

          <div className="spiritual-testament-tabs">
            <button
              type="button"
              className={activeTestament === "old" ? "active" : ""}
              onClick={() => setActiveTestament("old")}
            >
              <BookOpen size={18} />
              Old Testament – 10 Verses
            </button>

            <button
              type="button"
              className={activeTestament === "new" ? "active" : ""}
              onClick={() => setActiveTestament("new")}
            >
              <BookOpen size={18} />
              New Testament – 10 Verses
            </button>
          </div>

          <div className="spiritual-verses-grid">
            {verses.map((verse, index) => (
              <article className="spiritual-verse-card" key={verse.reference}>
                <span className="spiritual-verse-number">
                  {activeTestament === "old" ? index + 1 : index + 11}
                </span>

                <h3>{verse.reference}</h3>

                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* HEARTFELT PRAYER */}
      <section className="spiritual-prayer-section">
        <div className="spiritual-container">

          <div className="spiritual-prayer-card">
            <div className="spiritual-prayer-icon">
              <HeartHandshake size={43} />
            </div>

            <span className="spiritual-eyebrow">LET US PRAY TOGETHER</span>

            <h2>
              OUR HEARTFELT PRAYER FOR SPIRITUAL HEALING AND STRENGTH
            </h2>

            <div className="spiritual-prayer-text">
              <p>
                Heavenly Father, our loving and gracious God, we come
                before Your holy presence in the precious name of our
                Lord Jesus Christ.
              </p>

              <p>
                Father, we pray for everyone who is experiencing
                spiritual weakness, discouragement, guilt, fear, temptation
                or distance from You. Please draw them closer to Your
                presence and renew their hearts through Your Holy Spirit.
              </p>

              <p>
                Lord, forgive our sins and cleanse our hearts. Remove
                every attitude, habit and thought that takes us away from
                Your will. Give us a sincere desire to read Your Word,
                spend time in prayer and walk in obedience to Your
                commandments.
              </p>

              <p>
                Strengthen those whose faith has become weak. Encourage
                those who have lost hope. Restore those who have wandered
                away from Your ways. Give wisdom to those who are seeking
                Your direction.
              </p>

              <p>
                Holy Spirit, guide our thoughts, words and actions. Fill
                our hearts with love, joy, peace, patience, kindness and
                faithfulness. Help us to become more like Jesus Christ
                every day.
              </p>

              <p>
                May our lives become a testimony of Your grace, and may
                our families grow together in faith, holiness and the
                knowledge of Your Word.
              </p>

              <p>
                In the mighty and precious name of our Lord Jesus Christ,
                we pray. Amen.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="spiritual-contact-section">
        <div className="spiritual-container">

          <div className="spiritual-section-heading">
            <span className="spiritual-eyebrow">GOD’S FAMILY</span>
            <h2>CONTACT OUR PRAYER TEAM</h2>
            <div className="spiritual-heading-line" />
          </div>

          <div className="spiritual-contact-headings">
            <h3>MIRACLE PRAYER SUPPORT -</h3>
            <h3>HEALING PRAYER SUPPORT -</h3>
          </div>

          <p className="spiritual-whatsapp-label">WhatsApp No.</p>

          <ContactNumbers />

        </div>
      </section>

    </main>
  );
}

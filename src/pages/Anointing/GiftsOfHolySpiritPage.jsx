
import { useState } from "react";
import {
  BookOpen,
  Cross,
  HeartHandshake,
  Phone,
  MessageCircle,
  Flame,
  Gift,
  HandHeart,
  ShieldCheck,
  Lightbulb,
  Heart,
  Users,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

import "../../styles/pages/anointing/GiftsOfHolySpiritPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const spiritualGifts = [
  {
    title: "Word of Wisdom",
    description:
      "Spiritual wisdom to understand and apply God's truth in difficult situations.",
    icon: Lightbulb,
  },
  {
    title: "Word of Knowledge",
    description:
      "Knowledge given by the Holy Spirit for the benefit and encouragement of others.",
    icon: BookOpen,
  },
  {
    title: "Gift of Faith",
    description:
      "Special confidence in God and His promises in particular circumstances.",
    icon: ShieldCheck,
  },
  {
    title: "Gifts of Healing",
    description:
      "Spiritual gifts through which God brings healing and help to people who are suffering.",
    icon: Heart,
  },
  {
    title: "Working of Miracles",
    description:
      "Manifestations of God's power beyond ordinary human ability.",
    icon: Flame,
  },
  {
    title: "Prophecy",
    description:
      "Speaking a message inspired by God, in accordance with Scripture, for the strengthening, encouragement and comfort of believers.",
    icon: Cross,
  },
  {
    title: "Discerning of Spirits",
    description:
      "Discernment to recognise spiritual influences and distinguish truth from deception.",
    icon: ShieldCheck,
  },
  {
    title: "Divers Kinds of Tongues",
    description:
      "The gift of speaking in different kinds of tongues as the Holy Spirit gives utterance.",
    icon: MessageCircle,
  },
  {
    title: "Interpretation of Tongues",
    description:
      "The gift of interpreting a message spoken in tongues so that the Church may be edified.",
    icon: BookOpen,
  },
  {
    title: "Gifts of Service and Leadership",
    description:
      "Abilities to teach, serve, encourage, give, lead and show mercy to others.",
    icon: HandHeart,
  },
];

const reasons = [
  "To serve God and His Church faithfully.",
  "To encourage and strengthen fellow believers.",
  "To minister to people with love and compassion.",
  "To share the Gospel effectively.",
  "To build unity and spiritual maturity in the Church.",
  "To glorify Jesus Christ through our lives.",
  "To use our abilities for the benefit of others.",
];

const videosFirst = [
  "f8ozX-JXdz0",
  "lNuGbwEatZo",
  "cKPNPyU3P7E",
  "V8-QSLlAesc",
];

const videosSecond = [
  "Q9tluccd-gI",
  "FKGck7volmQ",
  "tZWY7zno594",
  "Ib43rQgr9Gs",
];

const oldTestamentVerses = [
  {
    reference: "Exodus 31:3",
    verse:
      "And I have filled him with the spirit of God, in wisdom, and in understanding, and in knowledge, and in all manner of workmanship,",
  },
  {
    reference: "Numbers 11:25",
    verse:
      "And the LORD came down in a cloud, and spake unto him, and took of the spirit that was upon him, and gave it unto the seventy elders: and it came to pass, that, when the spirit rested upon them, they prophesied, and did not cease.",
  },
  {
    reference: "1 Samuel 10:6",
    verse:
      "And the Spirit of the LORD will come upon thee, and thou shalt prophesy with them, and shalt be turned into another man.",
  },
  {
    reference: "1 Kings 3:9",
    verse:
      "Give therefore thy servant an understanding heart to judge thy people, that I may discern between good and bad: for who is able to judge this thy so great a people?",
  },
  {
    reference: "1 Chronicles 12:18",
    verse:
      "Then the spirit came upon Amasai, who was chief of the captains, and he said, Thine are we, David, and on thy side, thou son of Jesse: peace, peace be unto thee, and peace be to thine helpers; for thy God helpeth thee. Then David received them, and made them captains of the band.",
  },
  {
    reference: "2 Chronicles 15:1",
    verse:
      "And the Spirit of God came upon Azariah the son of Oded:",
  },
  {
    reference: "Isaiah 11:2",
    verse:
      "And the spirit of the LORD shall rest upon him, the spirit of wisdom and understanding, the spirit of counsel and might, the spirit of knowledge and of the fear of the LORD;",
  },
  {
    reference: "Joel 2:28",
    verse:
      "And it shall come to pass afterward, that I will pour out my spirit upon all flesh; and your sons and your daughters shall prophesy, your old men shall dream dreams, your young men shall see visions:",
  },
  {
    reference: "Joel 2:29",
    verse:
      "And also upon the servants and upon the handmaids in those days will I pour out my spirit.",
  },
  {
    reference: "Zechariah 4:6",
    verse:
      "Then he answered and spake unto me, saying, This is the word of the LORD unto Zerubbabel, saying, Not by might, nor by power, but by my spirit, saith the LORD of hosts.",
  },
];

const newTestamentVerses = [
  {
    reference: "Romans 12:6",
    verse:
      "Having then gifts differing according to the grace that is given to us, whether prophecy, let us prophesy according to the proportion of faith;",
  },
  {
    reference: "Romans 12:7",
    verse:
      "Or ministry, let us wait on our ministering: or he that teacheth, on teaching;",
  },
  {
    reference: "Romans 12:8",
    verse:
      "Or he that exhorteth, on exhortation: he that giveth, let him do it with simplicity; he that ruleth, with diligence; he that sheweth mercy, with cheerfulness.",
  },
  {
    reference: "1 Corinthians 12:4",
    verse:
      "Now there are diversities of gifts, but the same Spirit.",
  },
  {
    reference: "1 Corinthians 12:7",
    verse:
      "But the manifestation of the Spirit is given to every man to profit withal.",
  },
  {
    reference: "1 Corinthians 12:8",
    verse:
      "For to one is given by the Spirit the word of wisdom; to another the word of knowledge by the same Spirit;",
  },
  {
    reference: "1 Corinthians 12:9",
    verse:
      "To another faith by the same Spirit; to another the gifts of healing by the same Spirit;",
  },
  {
    reference: "1 Corinthians 12:10",
    verse:
      "To another the working of miracles; to another prophecy; to another discerning of spirits; to another divers kinds of tongues; to another the interpretation of tongues:",
  },
  {
    reference: "1 Corinthians 12:11",
    verse:
      "But all these worketh that one and the selfsame Spirit, dividing to every man severally as he will.",
  },
  {
    reference: "Ephesians 4:11",
    verse:
      "And he gave some, apostles; and some, prophets; and some, evangelists; and some, pastors and teachers;",
  },
];

function GiftsHero() {
  return (
    <section className="gifts-hero">
      <div className="gifts-hero-decoration gifts-hero-decoration-one" />
      <div className="gifts-hero-decoration gifts-hero-decoration-two" />

      <div className="gifts-hero-content">
        <span className="gifts-hero-label">
          ANOINTING
        </span>

        <h1>GIFTS OF THE HOLY SPIRIT</h1>

        <div className="gifts-hero-line" />
      </div>
    </section>
  );
}

function GiftsIntroduction() {
  return (
    <section className="gifts-intro-section">
      <div className="gifts-container">
        <div className="gifts-intro-heading">
          <span className="gifts-section-label">
            GIFTS OF THE HOLY SPIRIT
          </span>

          <h2>
            DISCOVER AND USE THE SPIRITUAL GIFTS GIVEN BY THE HOLY SPIRIT
          </h2>
        </div>

        <div className="gifts-intro-content">
          <p>
            The gifts of the Holy Spirit are special abilities and manifestations
            given by God to believers for the benefit of others and the building
            up of the Church. These gifts are not given for personal pride,
            competition or worldly recognition. They are given so that believers
            can serve God faithfully and minister to one another in love.
          </p>

          <p>
            The Bible teaches that there are different gifts, but the same
            Spirit. Every believer has a responsibility to use whatever God has
            entrusted to them with humility, faithfulness and love.
          </p>

          <p>
            In 1 Corinthians chapter 12, the Apostle Paul explains several
            manifestations of the Holy Spirit, including the word of wisdom,
            the word of knowledge, faith, gifts of healing, working of miracles,
            prophecy, discerning of spirits, different kinds of tongues and
            interpretation of tongues.
          </p>

          <p>
            The Bible also mentions gifts such as teaching, serving,
            exhortation, giving, leadership and showing mercy. These gifts help
            the Church fulfil its mission and demonstrate the love of Christ.
          </p>

          <p>
            At <strong>GOD’S FAMILY</strong>, we encourage believers to study
            the Word of God, pray for spiritual growth and use their God-given
            abilities responsibly.
          </p>
        </div>
      </div>
    </section>
  );
}

function SpiritualGiftsSection() {
  return (
    <section className="gifts-list-section">
      <div className="gifts-container">
        <div className="gifts-section-heading">
          <span className="gifts-section-label">
            SPIRITUAL GIFTS
          </span>

          <h2>DIFFERENT GIFTS OF THE HOLY SPIRIT</h2>
        </div>

        <div className="gifts-list-grid">
          {spiritualGifts.map((gift, index) => {
            const Icon = gift.icon;

            return (
              <article className="gifts-list-card" key={gift.title}>
                <div className="gifts-list-card-top">
                  <span className="gifts-list-count">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="gifts-list-icon">
                    <Icon size={21} />
                  </div>
                </div>

                <h3>{gift.title}</h3>
                <p>{gift.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function VideoGrid({ videos }) {
  return (
    <div className="gifts-video-grid">
      {videos.map((video, index) => (
        <div className="gifts-video-card" key={video}>
          <iframe
            src={`https://www.youtube.com/embed/${video}`}
            title={`Holy Spirit teaching video ${index + 1}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

function GiftsReasonsSection() {
  return (
    <section className="gifts-reasons-section">
      <div className="gifts-container">
        <div className="gifts-section-heading">
          <span className="gifts-section-label">
            GROW IN FAITH AND SERVICE
          </span>

          <h2>WHY SHOULD WE SEEK THE GIFTS OF THE HOLY SPIRIT?</h2>
        </div>

        <div className="gifts-reasons-grid">
          {reasons.map((reason, index) => (
            <div className="gifts-reason-card" key={reason}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GiftsContactSection({ title }) {
  return (
    <section className="gifts-contact-section">
      <div className="gifts-contact-panel">
        <div className="gifts-contact-header">
          <div className="gifts-contact-header-icon">
            <HeartHandshake size={22} />
          </div>

          <div>
            <span>GOD’S FAMILY</span>
            <h2>{title}</h2>
          </div>
        </div>

        <div className="gifts-contact-list">
          {contacts.map((number, index) => {
            const formatted = number.replace(
              /(\+\d{2})(\d{5})(\d{5})/,
              "$1 $2 $3"
            );

            return (
              <div className="gifts-contact-row" key={number}>
                <div className="gifts-contact-detail">
                  <span className="gifts-contact-index">
                    0{index + 1}
                  </span>

                  <span className="gifts-contact-number">
                    {formatted}
                  </span>
                </div>

                <div className="gifts-contact-buttons">
                  <a
                    href={`tel:${number}`}
                    aria-label={`Call ${formatted}`}
                    className="gifts-call-button"
                  >
                    <Phone size={16} />
                  </a>

                  <a
                    href={`https://wa.me/${number.replace("+", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${formatted}`}
                    className="gifts-whatsapp-button"
                  >
                    <MessageCircle size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GiftsVideoContent() {
  return (
    <section className="gifts-video-content-section">
      <div className="gifts-container">
        <div className="gifts-video-content-grid">
          <div className="gifts-video-side">
            <VideoGrid videos={videosFirst} />
          </div>

          <div className="gifts-content-side">
            <span className="gifts-section-label">
              SPIRITUAL GROWTH
            </span>

            <h2>WHY SHOULD WE SEEK THE GIFTS OF THE HOLY SPIRIT?</h2>

            <div className="gifts-reasons-list">
              {reasons.map((reason, index) => (
                <div className="gifts-reasons-list-item" key={reason}>
                  <CheckCircle2 size={18} />
                  <p>{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GiftsUseSection() {
  return (
    <section className="gifts-use-section">
      <div className="gifts-container">
        <div className="gifts-use-grid">
          <div className="gifts-use-content">
            <span className="gifts-section-label">
              FAITHFUL CHRISTIAN SERVICE
            </span>

            <h2>HOW SHOULD WE USE SPIRITUAL GIFTS?</h2>

            <p>
              Every spiritual gift must operate according to the Word of God
              and the character of Jesus Christ. Love must be the foundation
              of every ministry. Spiritual gifts should never be used to
              manipulate people, demand money, frighten others or establish
              personal superiority.
            </p>

            <p>
              Believers should test teachings and spiritual claims against
              Scripture, exercise discernment and seek responsible guidance
              from mature Christian leaders.
            </p>

            <p>
              Dear brothers and sisters, do not compare your gifts with those
              of others. God has a purpose for every believer. Seek His wisdom,
              remain humble and faithfully use the abilities He has entrusted
              to you.
            </p>

            <p className="gifts-invitation">
              <strong>
                GOD’S FAMILY welcomes your prayer requests for spiritual
                growth, discovery of spiritual gifts and empowerment to serve
                the Lord.
              </strong>
            </p>
          </div>

          <div className="gifts-use-videos">
            <VideoGrid videos={videosSecond} />
          </div>
        </div>
      </div>
    </section>
  );
}

function GiftsBibleSection() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <section className="gifts-bible-section">
      <div className="gifts-container">
        <div className="gifts-section-heading">
          <span className="gifts-section-label">
            GOD’S WORD
          </span>

          <h2>HOLY BIBLE VERSES – KJV</h2>
        </div>

        <div className="gifts-bible-tabs">
          <button
            type="button"
            className={
              activeTestament === "old"
                ? "gifts-bible-tab active"
                : "gifts-bible-tab"
            }
            onClick={() => setActiveTestament("old")}
          >
            Old Testament – 10 Verses
          </button>

          <button
            type="button"
            className={
              activeTestament === "new"
                ? "gifts-bible-tab active"
                : "gifts-bible-tab"
            }
            onClick={() => setActiveTestament("new")}
          >
            New Testament – 10 Verses
          </button>
        </div>

        <div className="gifts-bible-grid">
          {verses.map((item, index) => {
            const verseNumber =
              activeTestament === "old"
                ? index + 1
                : index + 11;

            return (
              <article className="gifts-verse-card" key={item.reference}>
                <div className="gifts-verse-heading">
                  <span>{String(verseNumber).padStart(2, "0")}</span>
                  <h3>{item.reference}</h3>
                </div>

                <p>“{item.verse}”</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GiftsPrayerSection() {
  return (
    <section className="gifts-prayer-section">
      <div className="gifts-prayer-card">
        <div className="gifts-prayer-icon">
          <HeartHandshake size={28} />
        </div>

        <span className="gifts-section-label">
          A PRAYER FOR SPIRITUAL GIFTS
        </span>

        <h2>OUR HEARTFELT PRAYER FOR THE GIFTS OF THE HOLY SPIRIT</h2>

        <div className="gifts-prayer-content">
          <p>
            Heavenly Father, our loving God, we come before You in the precious
            name of Jesus Christ.
          </p>

          <p>
            Father, thank You for the wonderful gifts of the Holy Spirit. We
            acknowledge that every good gift comes from You, and we desire to
            use whatever You have entrusted to us for Your glory.
          </p>

          <p>
            Holy Spirit, teach us to understand Your Word and recognise the
            gifts You have given to Your people. Grant us wisdom, knowledge,
            faith, discernment and love.
          </p>

          <p>
            Help us to use our gifts with humility and responsibility. Remove
            pride, jealousy, competition and selfish ambition from our hearts.
            Teach us to encourage the weak, comfort the suffering, serve the
            needy and strengthen the Church.
          </p>

          <p>
            Lord, let every spiritual gift operate in truth, order and love.
            May our ministries point people towards Jesus Christ and bring
            glory to Your holy name.
          </p>

          <p>
            In the precious name of Jesus Christ, we pray. Amen.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function GiftsOfHolySpiritPage() {
  return (
    <main className="gifts-page">
      <GiftsHero />

      <GiftsIntroduction />

      <SpiritualGiftsSection />

      <GiftsVideoContent />

      <GiftsReasonsSection />

      <GiftsContactSection title="ONLINE PRAYER HELP & SUPPORT" />

      <GiftsUseSection />

      <GiftsBibleSection />

      <GiftsPrayerSection />

      <GiftsContactSection title="PRAYER HELP & SUPPORT" />
    </main>
  );
}

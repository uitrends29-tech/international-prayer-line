
import { useState } from "react";
import {
  BookOpen,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  Cross,
  ShieldCheck,
} from "lucide-react";
import "../../styles/pages/divinePeace/DivinePeaceSubmenu1Page.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  [
    "qrUdtCm5KkQ",
    "5MTrpN7BPHY",
    "DpCoak_uVqg",
    "aZuL42AaIgA",
  ],
  [
    "lBLhEnvS1AY",
    "m1HYeiYHDGg",
    "xs9rAv4Pxeg",
    "X3xbG245FBs",
  ],
];

const oldTestament = [
  {
    reference: "Leviticus 26:6",
    verse:
      "And I will give peace in the land, and ye shall lie down, and none shall make you afraid: and I will rid evil beasts out of the land, neither shall the sword go through your land.",
  },
  {
    reference: "Numbers 6:26",
    verse:
      "The LORD lift up his countenance upon thee, and give thee peace.",
  },
  {
    reference: "Psalm 29:11",
    verse:
      "The LORD will give strength unto his people; the LORD will bless his people with peace.",
  },
  {
    reference: "Psalm 34:14",
    verse: "Depart from evil, and do good; seek peace, and pursue it.",
  },
  {
    reference: "Psalm 37:11",
    verse:
      "But the meek shall inherit the earth; and shall delight themselves in the abundance of peace.",
  },
  {
    reference: "Psalm 72:7",
    verse:
      "In his days shall the righteous flourish; and abundance of peace so long as the moon endureth.",
  },
  {
    reference: "Psalm 85:8",
    verse:
      "I will hear what God the LORD will speak: for he will speak peace unto his people, and to his saints: but let them not turn again to folly.",
  },
  {
    reference: "Psalm 119:165",
    verse:
      "Great peace have they which love thy law: and nothing shall offend them.",
  },
  {
    reference: "Isaiah 26:3",
    verse:
      "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
  },
  {
    reference: "Isaiah 32:17",
    verse:
      "And the work of righteousness shall be peace; and the effect of righteousness quietness and assurance for ever.",
  },
];

const newTestament = [
  {
    reference: "John 14:27",
    verse:
      "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
  },
  {
    reference: "John 16:33",
    verse:
      "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
  },
  {
    reference: "Romans 5:1",
    verse:
      "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:",
  },
  {
    reference: "Romans 8:6",
    verse:
      "For to be carnally minded is death; but to be spiritually minded is life and peace.",
  },
  {
    reference: "Romans 14:17",
    verse:
      "For the kingdom of God is not meat and drink; but righteousness, and peace, and joy in the Holy Ghost.",
  },
  {
    reference: "Romans 15:13",
    verse:
      "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.",
  },
  {
    reference: "2 Corinthians 13:11",
    verse:
      "Finally, brethren, farewell. Be perfect, be of good comfort, be of one mind, live in peace; and the God of love and peace shall be with you.",
  },
  {
    reference: "Philippians 4:7",
    verse:
      "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "Colossians 3:15",
    verse:
      "And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.",
  },
  {
    reference: "2 Thessalonians 3:16",
    verse:
      "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.",
  },
];

function DivinePeaceSubmenuHero() {
  return (
    <section className="dp-sub-hero">
      <div className="dp-sub-hero-decoration dp-sub-hero-decoration-one" />
      <div className="dp-sub-hero-decoration dp-sub-hero-decoration-two" />

      <div className="dp-sub-container dp-sub-hero-content">
        <span className="dp-sub-hero-label">DIVINE PEACE</span>
        <h1>Experience the Peace That Comes from God</h1>
        <span className="dp-sub-hero-divider" />
        <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</p>
      </div>
    </section>
  );
}

function VideoGrid({ videos }) {
  return (
    <div className="dp-sub-video-grid">
      {videos.map((videoId, index) => (
        <a
          className="dp-sub-video-card"
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noreferrer"
          key={videoId}
          aria-label={`Watch Divine Peace video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={`Divine Peace video ${index + 1}`}
            loading="lazy"
          />
          <span className="dp-sub-video-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function DivinePeaceContentVideos() {
  return (
    <section className="dp-sub-section dp-sub-content-section">
      <div className="dp-sub-container">
        <div className="dp-sub-video-row">
          <div className="dp-sub-video-column">
            <VideoGrid videos={videoGroups[0]} />
          </div>

          <div className="dp-sub-copy">
            <span className="dp-sub-copy-label">
              INTERNATIONAL PRAYER LINE – GOD’S FAMILY
            </span>
            <h2>Experience the Peace That Comes from God</h2>

            <p>
              Divine peace is a precious gift that comes from our Heavenly
              Father. It is a deep assurance in the heart that God is with us,
              even when life becomes difficult. It does not mean that we will
              never face problems, disappointments or unexpected challenges.
              Rather, it means that we can trust the Lord through every
              situation because He is faithful and His promises never fail.
            </p>

            <p>
              The peace offered by the world often depends on comfortable
              circumstances, financial security, good health or the approval of
              others. But the peace of God is different. It can remain in our
              hearts even when circumstances are uncertain. When we surrender
              our lives to Jesus Christ, trust His Word and spend time in
              prayer, we learn to depend on His strength rather than being
              controlled by fear.
            </p>

            <p>
              The Bible teaches us to seek peace, pursue righteousness, forgive
              others and place our burdens in God's hands. Divine peace grows
              as we develop a close relationship with the Lord. It also helps
              us respond to others with patience, kindness and love instead of
              anger and bitterness.
            </p>
          </div>
        </div>

        <div className="dp-sub-video-row dp-sub-video-row-reverse">
          <div className="dp-sub-copy">
            <span className="dp-sub-copy-label">
              A MESSAGE OF FAITH AND HOPE
            </span>

            <p>
              Dear friend, whatever situation you are facing today, remember
              that God has not abandoned you. You can come to Him through
              prayer and receive strength to face each day. Let the Word of God
              fill your heart, guide your decisions and renew your hope.
            </p>

            <p>
              At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
              are ready to pray with you and encourage you through the promises
              of Scripture. May the peace of our Lord Jesus Christ fill your
              heart and guide your life.
            </p>
          </div>

          <div className="dp-sub-video-column">
            <VideoGrid videos={videoGroups[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function DivinePeaceContact({ title }) {
  return (
    <section className="dp-sub-contact-section">
      <div className="dp-sub-container">
        <div className="dp-sub-contact-panel">
          <div className="dp-sub-contact-header">
            <div className="dp-sub-contact-icon">
              <HeartHandshake size={24} />
            </div>
            <div>
              <h2>{title}</h2>
              <span>WhatsApp No.</span>
            </div>
          </div>

          <div className="dp-sub-contact-list">
            {contacts.map((number) => (
              <div className="dp-sub-contact-item" key={number}>
                <span className="dp-sub-contact-number">{number}</span>

                <div className="dp-sub-contact-actions">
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
        </div>
      </div>
    </section>
  );
}

function DivinePeaceBibleVerses() {
  const [testament, setTestament] = useState("old");
  const verses = testament === "old" ? oldTestament : newTestament;

  return (
    <section className="dp-sub-section dp-sub-bible-section">
      <div className="dp-sub-container">
        <div className="dp-sub-section-heading">
          <span>HOLY BIBLE – KJV</span>
          <h2>20 Important Bible Verses About Divine Peace (KJV)</h2>
        </div>

        <div className="dp-sub-tabs">
          <button
            type="button"
            className={testament === "old" ? "active" : ""}
            onClick={() => setTestament("old")}
          >
            Old Testament – 10 Bible Verses
          </button>

          <button
            type="button"
            className={testament === "new" ? "active" : ""}
            onClick={() => setTestament("new")}
          >
            New Testament – 10 Bible Verses
          </button>
        </div>

        <div className="dp-sub-verses-grid">
          {verses.map((item, index) => (
            <article className="dp-sub-verse-card" key={item.reference}>
              <span className="dp-sub-verse-number">
                {testament === "old" ? index + 1 : index + 11}
              </span>

              <div className="dp-sub-verse-content">
                <h3>{item.reference}</h3>
                <p>{item.verse}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DivinePeacePrayer() {
  return (
    <section className="dp-sub-prayer-section">
      <div className="dp-sub-container">
        <div className="dp-sub-prayer-card">
          <div className="dp-sub-prayer-icon">
            <Cross size={27} />
          </div>

          <span className="dp-sub-copy-label">LET US PRAY TOGETHER</span>
          <h2>A Prayer for Divine Peace</h2>

          <div className="dp-sub-prayer-copy">
            <p>Heavenly Father,</p>

            <p>
              Thank You for being the God of peace and for loving us with
              everlasting love. We come before You in the precious name of
              Jesus Christ. Please fill our hearts with Your divine peace and
              help us to trust You in every circumstance.
            </p>

            <p>
              Lord, when difficulties arise, strengthen our faith. When fear
              enters our hearts, remind us of Your promises. When we feel weak,
              renew our strength. Teach us not to depend only on what we see,
              but to trust in Your unfailing Word.
            </p>

            <p>
              Remove bitterness, hatred, anger and unforgiveness from our
              hearts. Help us to become peacemakers who show kindness, patience
              and love to others. Bless our homes, relationships and daily
              lives with Your presence.
            </p>

            <p>
              May Your peace remain in our hearts today and always. In the
              mighty name of Jesus Christ, we pray.
            </p>

            <p>
              <strong>AMEN.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DivinePeaceSubmenu1Page() {
  return (
    <main className="dp-sub-page">
      <DivinePeaceSubmenuHero />
      <DivinePeaceContentVideos />
      <DivinePeaceContact title="MOBILE NUMBER FOR PRAYER -" />
      <DivinePeaceBibleVerses />
      <DivinePeaceContact title="CONTACT NUMBER FOR PRAYER -" />
      <DivinePeacePrayer />
    </main>
  );
}

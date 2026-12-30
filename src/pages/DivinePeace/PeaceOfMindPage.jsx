
import { useState } from "react";
import {
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  Cross,
  Brain,
  BookOpen,
  ShieldCheck,
  HandHeart,
} from "lucide-react";
import "../../styles/pages/divinePeace/PeaceOfMindPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  ["GBUEQPAq_6k", "c1C_MOy4YfA", "LOygXoYUvcw", "tk8gXV1M3yM"],
  ["GXJnUzXV9eU", "XQ5mMcWqliM", "76D4JqsdAro", "C0Gk6fxZ87o"],
];

const oldTestament = [
  {
    reference: "Deuteronomy 31:8",
    verse:
      "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.",
  },
  {
    reference: "Joshua 1:9",
    verse:
      "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
  },
  {
    reference: "Psalm 23:4",
    verse:
      "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  },
  {
    reference: "Psalm 34:4",
    verse:
      "I sought the LORD, and he heard me, and delivered me from all my fears.",
  },
  {
    reference: "Psalm 42:11",
    verse:
      "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God.",
  },
  {
    reference: "Psalm 46:1",
    verse:
      "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 55:22",
    verse:
      "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
  },
  {
    reference: "Psalm 94:19",
    verse:
      "In the multitude of my thoughts within me thy comforts delight my soul.",
  },
  {
    reference: "Proverbs 3:5–6",
    verse:
      "Trust in the LORD with all thine heart; and lean not unto thine own understanding.\nIn all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Isaiah 41:10",
    verse:
      "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
];

const newTestament = [
  {
    reference: "Matthew 6:34",
    verse:
      "Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself. Sufficient unto the day is the evil thereof.",
  },
  {
    reference: "Matthew 11:28",
    verse:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "John 14:1",
    verse:
      "Let not your heart be troubled: ye believe in God, believe also in me.",
  },
  {
    reference: "Romans 8:28",
    verse:
      "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
  },
  {
    reference: "Romans 12:2",
    verse:
      "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
  },
  {
    reference: "1 Corinthians 10:13",
    verse:
      "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
  },
  {
    reference: "2 Corinthians 1:3–4",
    verse:
      "Blessed be God, even the Father of our Lord Jesus Christ, the Father of mercies, and the God of all comfort;\nWho comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble, by the comfort wherewith we ourselves are comforted of God.",
  },
  {
    reference: "Philippians 4:6–7",
    verse:
      "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "2 Timothy 1:7",
    verse:
      "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
  },
  {
    reference: "1 Peter 5:7",
    verse:
      "Casting all your care upon him; for he careth for you.",
  },
];

function PeaceOfMindHero() {
  return (
    <section className="pom-hero">
      <div className="pom-hero-decoration pom-hero-decoration-one" />
      <div className="pom-hero-decoration pom-hero-decoration-two" />

      <div className="pom-container pom-hero-content">
        <span className="pom-hero-label">DIVINE PEACE</span>
        <h1>Finding Peace of Mind Through the Lord</h1>
        <span className="pom-hero-divider" />
        <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</p>
      </div>
    </section>
  );
}

function PeaceOfMindVideos() {
  return (
    <section className="pom-section pom-content-section">
      <div className="pom-container">
        <div className="pom-video-row">
          <div className="pom-video-column">
            <VideoGrid videos={videoGroups[0]} />
          </div>

          <div className="pom-copy">
            <span className="pom-copy-label">DIVINE PEACE</span>
            <h2>Finding Peace of Mind Through the Lord</h2>

            <p>
              Peace of mind is a precious blessing. Many people experience
              unwanted tension, excessive worries, fear, uncertainty and
              emotional exhaustion because of the challenges of daily life.
              Some are troubled by financial responsibilities, family
              problems, health concerns, relationship difficulties, employment
              pressures or painful memories. Others may silently struggle with
              anxiety, depression or feelings of hopelessness.
            </p>

            <p>
              A troubled mind can affect our sleep, relationships, decisions
              and daily activities. Even when everything appears normal
              outwardly, a person may be carrying a heavy burden within. God
              understands our struggles and invites us to bring our worries
              before Him. He does not reject those who are weak or
              brokenhearted. His Word offers hope, encouragement and strength.
            </p>

            <p>
              The Bible teaches us to pray about everything and to place our
              cares in the hands of the Lord. As we meditate on Scripture,
              develop a habit of prayer and learn to trust God's promises, we
              can find spiritual strength to face our thoughts and
              circumstances. We may not receive an immediate answer to every
              problem, but we can seek God's help one day at a time.
            </p>
          </div>
        </div>

        <div className="pom-video-row pom-video-row-reverse">
          <div className="pom-copy">
            <span className="pom-copy-label">HOPE, CARE AND ENCOURAGEMENT</span>

            <p>
              If you are experiencing depression, persistent anxiety or other
              mental-health difficulties, please remember that you are not
              alone and that seeking help is not a sign of weak faith. Prayer
              and pastoral encouragement can accompany appropriate support
              from qualified doctors, counsellors and mental-health
              professionals. Please seek urgent help if you feel unsafe or are
              thinking of harming yourself.
            </p>

            <p>
              Dear friend, do not allow your present struggles to convince you
              that your future is without hope. Your life is precious. God
              cares for you, and there are people who can walk beside you.
              Bring your concerns to the Lord and take the next helpful step
              with courage.
            </p>

            <p>
              At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
              are willing to pray with you, listen with compassion and
              encourage you through God's Word.
            </p>
          </div>

          <div className="pom-video-column">
            <VideoGrid videos={videoGroups[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoGrid({ videos }) {
  return (
    <div className="pom-video-grid">
      {videos.map((videoId, index) => (
        <a
          className="pom-video-card"
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noreferrer"
          key={videoId}
          aria-label={`Watch Peace of Mind video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={`Peace of Mind video ${index + 1}`}
            loading="lazy"
          />
          <span className="pom-video-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function PeaceOfMindContact({ title }) {
  return (
    <section className="pom-contact-section">
      <div className="pom-container">
        <div className="pom-contact-panel">
          <div className="pom-contact-header">
            <div className="pom-contact-icon">
              <HeartHandshake size={24} />
            </div>
            <div>
              <h2>{title}</h2>
              <span>WhatsApp No.</span>
            </div>
          </div>

          <div className="pom-contact-list">
            {contacts.map((number) => (
              <div className="pom-contact-item" key={number}>
                <span className="pom-contact-number">{number}</span>

                <div className="pom-contact-actions">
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

function PeaceOfMindBibleSection() {
  const [testament, setTestament] = useState("old");
  const verses = testament === "old" ? oldTestament : newTestament;

  return (
    <section className="pom-section pom-bible-section">
      <div className="pom-container">
        <div className="pom-section-heading">
          <span>HOLY BIBLE – KJV</span>
          <h2>20 Important Bible Verses About Peace of Mind (KJV)</h2>
        </div>

        <div className="pom-tabs">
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

        <div className="pom-verses-grid">
          {verses.map((item, index) => (
            <article className="pom-verse-card" key={item.reference}>
              <span className="pom-verse-number">
                {testament === "old" ? index + 1 : index + 11}
              </span>

              <div className="pom-verse-content">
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

function PeaceOfMindPrayer() {
  return (
    <section className="pom-prayer-section">
      <div className="pom-container">
        <div className="pom-prayer-card">
          <div className="pom-prayer-icon">
            <Cross size={27} />
          </div>

          <span className="pom-copy-label">LET US PRAY TOGETHER</span>
          <h2>A Prayer for Peace of Mind</h2>

          <div className="pom-prayer-copy">
            <p>Loving Heavenly Father,</p>

            <p>
              We come before You in the name of Jesus Christ, bringing every
              troubled heart and burdened mind into Your presence. Lord, You
              know every hidden worry, every silent tear, every sleepless night
              and every struggle that people are unable to explain to others.
            </p>

            <p>
              Father, please strengthen those who are overwhelmed by unwanted
              tensions, fear, anxiety and emotional pain. Give them courage to
              face each day. Help them to find hope when they feel discouraged
              and comfort when they feel lonely.
            </p>

            <p>
              Lord, guide those who are experiencing depression and other
              mental-health challenges. Lead them to understanding family
              members, trustworthy friends, qualified counsellors and
              appropriate medical care. Remove the shame and stigma that
              prevent people from asking for help.
            </p>

            <p>
              Teach us to surrender our worries to You through prayer. Renew
              our minds through Your Word and help us to take each day with
              faith and wisdom. Let Your peace guard our hearts and minds
              through Jesus Christ.
            </p>

            <p>
              In the precious name of Jesus Christ, we pray.{" "}
              <strong>AMEN.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PeaceOfMindPage() {
  return (
    <main className="pom-page">
      <PeaceOfMindHero />
      <PeaceOfMindVideos />
      <PeaceOfMindContact title="PRAYER SUPPORT FOR DELIVERANCE -" />
      <PeaceOfMindBibleSection />
      <PeaceOfMindContact title="PRAYER SUPPORT FOR MIRACLE -" />
      <PeaceOfMindPrayer />
    </main>
  );
}

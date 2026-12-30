
import {
  ShieldCheck,
  BookOpen,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  Cross,
} from "lucide-react";

import "../../styles/pages/divineProtection/FromEnemiesPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "1Yo4bRGwhOQ",
  "6fQffMSUKMc",
  "DPUm31Zrc-8",
  "m4FlT8vNUcA",
];

const secondVideos = [
  "veYjzyyA2Z0",
  "vnXUEeVPbEg",
  "rTHOM0zJ4Wc",
  "CnfOUXtjsxs",
];

const oldTestament = [
  {
    reference: "Exodus 14:14",
    verse:
      "The LORD shall fight for you, and ye shall hold your peace.",
  },
  {
    reference: "Deuteronomy 20:4",
    verse:
      "For the LORD your God is he that goeth with you, to fight for you against your enemies, to save you.",
  },
  {
    reference: "2 Samuel 22:2–3",
    verse:
      "And he said, The LORD is my rock, and my fortress, and my deliverer; The God of my rock; in him will I trust: he is my shield, and the horn of my salvation, my high tower, and my refuge, my saviour; thou savest me from violence.",
  },
  {
    reference: "Psalm 18:48",
    verse:
      "He delivereth me from mine enemies: yea, thou liftest me up above those that rise up against me: thou hast delivered me from the violent man.",
  },
  {
    reference: "Psalm 27:1",
    verse:
      "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
  },
  {
    reference: "Psalm 34:17",
    verse:
      "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Psalm 37:39–40",
    verse:
      "But the salvation of the righteous is of the LORD: he is their strength in the time of trouble. And the LORD shall help them, and deliver them: he shall deliver them from the wicked, and save them, because they trust in him.",
  },
  {
    reference: "Psalm 41:11",
    verse:
      "By this I know that thou favourest me, because mine enemy doth not triumph over me.",
  },
  {
    reference: "Psalm 91:14",
    verse:
      "Because he hath set his love upon me, therefore will I deliver him: I will set him on high, because he hath known my name.",
  },
  {
    reference: "Isaiah 54:17",
    verse:
      "No weapon that is formed against thee shall prosper; and every tongue that shall rise against thee in judgment thou shalt condemn. This is the heritage of the servants of the LORD, and their righteousness is of me, saith the LORD.",
  },
];

const newTestament = [
  {
    reference: "Matthew 5:44",
    verse:
      "But I say unto you, Love your enemies, bless them that curse you, do good to them that hate you, and pray for them which despitefully use you, and persecute you;",
  },
  {
    reference: "Luke 6:27–28",
    verse:
      "But I say unto you which hear, Love your enemies, do good to them which hate you, Bless them that curse you, and pray for them which despitefully use you.",
  },
  {
    reference: "Romans 8:31",
    verse:
      "What shall we then say to these things? If God be for us, who can be against us?",
  },
  {
    reference: "Romans 12:17",
    verse:
      "Recompense to no man evil for evil. Provide things honest in the sight of all men.",
  },
  {
    reference: "Romans 12:19",
    verse:
      "Dearly beloved, avenge not yourselves, but rather give place unto wrath: for it is written, Vengeance is mine; I will repay, saith the Lord.",
  },
  {
    reference: "Romans 12:21",
    verse:
      "Be not overcome of evil, but overcome evil with good.",
  },
  {
    reference: "2 Thessalonians 3:3",
    verse:
      "But the Lord is faithful, who shall stablish you, and keep you from evil.",
  },
  {
    reference: "2 Timothy 4:18",
    verse:
      "And the Lord shall deliver me from every evil work, and will preserve me unto his heavenly kingdom: to whom be glory for ever and ever. Amen.",
  },
  {
    reference: "Hebrews 13:6",
    verse:
      "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do unto me.",
  },
  {
    reference: "1 Peter 3:9",
    verse:
      "Not rendering evil for evil, or railing for railing: but contrariwise blessing; knowing that ye are thereunto called, that ye should inherit a blessing.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="fep-video-grid">
      {videos.map((video, index) => (
        <a
          className="fep-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noopener noreferrer"
          key={video}
          aria-label={`Watch video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Divine protection from enemies video ${index + 1}`}
            loading="lazy"
          />
          <span className="fep-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactPanel({ title }) {
  return (
    <div className="fep-contact-card">
      <div className="fep-contact-heading">
        <span className="fep-contact-icon">
          <HeartHandshake size={23} />
        </span>
        <h3>{title}</h3>
      </div>

      <p className="fep-contact-label">WhatsApp No.</p>

      <div className="fep-contact-list">
        {contacts.map((number) => {
          const cleanNumber = number.replace("+", "");

          return (
            <div className="fep-contact-number" key={number}>
              <span>{number}</span>

              <div className="fep-contact-actions">
                <a href={`tel:${number}`}>
                  <Phone size={16} />
                  <span>Call</span>
                </a>

                <a
                  href={`https://wa.me/${cleanNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VerseGroup({ title, verses, startNumber }) {
  return (
    <div className="fep-verse-group">
      <h3>{title}</h3>

      <div className="fep-verses-grid">
        {verses.map((item, index) => (
          <article className="fep-verse-card" key={item.reference}>
            <span className="fep-verse-number">
              {startNumber + index}
            </span>

            <div>
              <h4>{item.reference}</h4>
              <p>“{item.verse}”</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function FromEnemiesPage() {
  return (
    <main className="fep-page">

      {/* HERO */}
      <section className="fep-hero">
        <div className="container">
          <div className="fep-hero-content">
            <span className="fep-eyebrow">
              DIVINE PROTECTION
            </span>

            <h1>
              God's Protection and Guidance When Facing Enemies
            </h1>

            <div className="fep-hero-line" />

            <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="fep-intro-section">
        <div className="container">
          <div className="fep-intro-heading">
            <span className="fep-heading-icon">
              <ShieldCheck size={27} />
            </span>

            <h2>
              God's Protection and Guidance When Facing Enemies
            </h2>
          </div>

          <div className="fep-intro-copy">
            <p>
              Throughout life, people may encounter opposition, hostility,
              jealousy, unfair treatment, false accusations, betrayal,
              threats and conflict. Sometimes these difficulties come
              from people we know, while at other times they arise from
              unexpected situations. Such experiences can cause fear,
              emotional pain, frustration and uncertainty.
            </p>

            <p>
              The Holy Bible teaches us that God is our refuge, defender
              and righteous judge. When we face opposition, we can bring
              our concerns before Him through prayer. We do not need to
              allow hatred, revenge or bitterness to control our hearts.
              Instead, we should trust God, seek wisdom and respond with
              patience, courage and integrity.
            </p>

            <p>
              The Bible contains many examples of people who faced enemies
              and difficult circumstances. David faced opposition, yet he
              continued to trust the Lord. Joseph experienced betrayal,
              yet God guided him through his suffering. Daniel remained
              faithful to God even when others plotted against him. Their
              lives remind us that opposition does not have to destroy our
              faith or determine our future.
            </p>
          </div>
        </div>
      </section>

      {/* FIRST VIDEO SECTION: VIDEOS LEFT, CONTENT RIGHT */}
      <section className="fep-video-feature fep-video-feature-first">
        <div className="container">
          <div className="fep-feature-layout">
            <div className="fep-feature-media">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="fep-feature-content">
              <span className="fep-feature-icon">
                <ShieldCheck size={27} />
              </span>

              <p>
                God's protection also calls us to live responsibly. If
                someone is threatening, harassing, abusing or harming
                you, do not ignore the danger. Seek safety, speak with
                trustworthy people and contact appropriate authorities
                when necessary. Prayer and practical protection should
                work together.
              </p>

              <p>
                Jesus Christ taught His followers to love their enemies,
                bless those who curse them and pray for those who mistreat
                them. This does not mean accepting abuse or remaining in
                an unsafe situation. It means refusing to become controlled
                by hatred and revenge while pursuing truth, justice and
                peace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND VIDEO SECTION: CONTENT LEFT, VIDEOS RIGHT */}
      <section className="fep-video-feature fep-video-feature-second">
        <div className="container">
          <div className="fep-feature-layout">
            <div className="fep-feature-content">
              <span className="fep-feature-icon">
                <HeartHandshake size={27} />
              </span>

              <p>
                Dear friend, if you are facing enemies, opposition, false
                accusations or injustice, do not lose hope. Ask God to
                protect you, guide your decisions and give you courage.
                Continue to walk in truth and integrity. Let the Lord be
                your defender and your strength.
              </p>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we desire to pray for those who are experiencing hostility,
                threats, injustice and difficult relationships. May the
                Lord give you wisdom, protection, courage and peace.
              </p>
            </div>

            <div className="fep-feature-media">
              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT PANELS */}
      <section className="fep-contact-section">
        <div className="container">
          <div className="fep-section-heading">
            <span className="fep-heading-icon">
              <Phone size={25} />
            </span>
            <h2>Prayer Support</h2>
          </div>

          <div className="fep-contact-grid">
            <ContactPanel title="HEALING AND MIRACLE PRAYER -" />
            <ContactPanel title="DELIVERANCE PRAYER SUPPORT -" />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="fep-bible-section">
        <div className="container">
          <div className="fep-section-heading">
            <span className="fep-heading-icon">
              <BookOpen size={26} />
            </span>

            <h2>
              20 Important Bible Verses About Protection from Enemies (KJV)
            </h2>
          </div>

          <VerseGroup
            title="Old Testament – 10 Bible Verses"
            verses={oldTestament}
            startNumber={1}
          />

          <VerseGroup
            title="New Testament – 10 Bible Verses"
            verses={newTestament}
            startNumber={11}
          />
        </div>
      </section>

      {/* PRAYER */}
      <section className="fep-prayer-section">
        <div className="container">
          <div className="fep-prayer-card">
            <span className="fep-prayer-icon">
              <Cross size={30} />
            </span>

            <h2>A Prayer for Protection from Enemies</h2>

            <div className="fep-prayer-copy">
              <p>Heavenly Father,</p>

              <p>
                We come before You in the mighty name of our Lord Jesus
                Christ. Thank You for being our refuge, defender and
                righteous judge.
              </p>

              <p>
                Lord, You know every person who is facing opposition,
                jealousy, false accusations, hostility, betrayal, threats
                or injustice. You understand their pain and know every
                situation that they are unable to share with others.
              </p>

              <p>
                Father, please protect them from harm and guide them
                towards safety. Give them wisdom to recognise dangerous
                situations and courage to take appropriate action. Bring
                trustworthy people into their lives who can support and
                encourage them.
              </p>

              <p>
                Lord, protect our hearts from hatred, revenge, bitterness
                and unforgiveness. Teach us to follow the example of Jesus
                Christ by responding with truth, love and wisdom. Help us
                to forgive without accepting wrongdoing, and to pursue
                peace without remaining in danger.
              </p>

              <p>
                Father, defend those who are treated unfairly. Let truth
                be revealed, justice be pursued and innocent people receive
                protection. Give us patience when we face opposition and
                strength to continue doing what is right.
              </p>

              <p>
                May Your presence be our confidence and Your Word our
                guide. We place every difficult relationship and every
                troubling circumstance into Your hands.
              </p>

              <p>
                In the mighty and precious name of Jesus Christ, we pray.
              </p>

              <strong>AMEN.</strong>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

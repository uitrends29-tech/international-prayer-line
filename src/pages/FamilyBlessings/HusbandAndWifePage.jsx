
import { useState } from "react";
import {
  Heart,
  HeartHandshake,
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  HandHeart,
  ChevronDown,
} from "lucide-react";
import "../../styles/pages/familyBlessings/HusbandAndWifePage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videos = [
  "j68n8hGCq5c",
  "oHJ-0i91VXg",
  "gJBmdRYGZfU",
  "y3mttWSEiKE",
  "_l2koxCiEfQ",
  "_fVjHv-cR_g",
  "Y5pvb8NUYq4",
  "A4ULSdA1pXE",
];

const oldTestament = [
  {
    reference: "Genesis 2:18",
    text: "And the LORD God said, It is not good that the man should be alone; I will make him an help meet for him.",
  },
  {
    reference: "Genesis 2:24",
    text: "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
  },
  {
    reference: "Proverbs 5:18",
    text: "Let thy fountain be blessed: and rejoice with the wife of thy youth.",
  },
  {
    reference: "Proverbs 12:4",
    text: "A virtuous woman is a crown to her husband: but she that maketh ashamed is as rottenness in his bones.",
  },
  {
    reference: "Proverbs 18:22",
    text: "Whoso findeth a wife findeth a good thing, and obtaineth favour of the LORD.",
  },
  {
    reference: "Proverbs 19:14",
    text: "House and riches are the inheritance of fathers: and a prudent wife is from the LORD.",
  },
  {
    reference: "Ecclesiastes 4:9",
    text: "Two are better than one; because they have a good reward for their labour.",
  },
  {
    reference: "Ecclesiastes 4:10",
    text: "For if they fall, the one will lift up his fellow: but woe to him that is alone when he falleth; for he hath not another to help him up.",
  },
  {
    reference: "Ecclesiastes 4:12",
    text: "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.",
  },
  {
    reference: "Song of Solomon 8:7",
    text: "Many waters cannot quench love, neither can the floods drown it: if a man would give all the substance of his house for love, it would utterly be contemned.",
  },
];

const newTestament = [
  {
    reference: "Matthew 19:6",
    text: "Wherefore they are no more twain, but one flesh. What therefore God hath joined together, let not man put asunder.",
  },
  {
    reference: "1 Corinthians 7:3",
    text: "Let the husband render unto the wife due benevolence: and likewise also the wife unto the husband.",
  },
  {
    reference: "1 Corinthians 13:4",
    text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,",
  },
  {
    reference: "1 Corinthians 13:5",
    text: "Doth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;",
  },
  {
    reference: "Ephesians 4:2",
    text: "With all lowliness and meekness, with longsuffering, forbearing one another in love;",
  },
  {
    reference: "Ephesians 4:32",
    text: "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you.",
  },
  {
    reference: "Ephesians 5:25",
    text: "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;",
  },
  {
    reference: "Ephesians 5:33",
    text: "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband.",
  },
  {
    reference: "Colossians 3:14",
    text: "And above all these things put on charity, which is the bond of perfectness.",
  },
  {
    reference: "1 Peter 3:7",
    text: "Likewise, ye husbands, dwell with them according to knowledge, giving honour unto the wife, as unto the weaker vessel, and as being heirs together of the grace of life; that your prayers be not hindered.",
  },
];

function VideoGrid({ items, label }) {
  return (
    <div className="haw-video-grid" aria-label={label}>
      {items.map((video, index) => (
        <a
          className="haw-video-card"
          href={`https://youtu.be/${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`YouTube video ${index + 1}`}
            loading="lazy"
          />
          <span className="haw-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactPanel({ heading, icon: Icon }) {
  return (
    <div className="haw-contact-panel">
      <div className="haw-contact-heading">
        <span className="haw-contact-icon">
          <Icon size={21} />
        </span>
        <div>
          <h3>{heading}</h3>
          <p>WhatsApp No.</p>
        </div>
      </div>

      <div className="haw-contact-list">
        {contacts.map((number) => (
          <div className="haw-contact-item" key={`${heading}-${number}`}>
            <span className="haw-contact-number">{number}</span>
            <div className="haw-contact-actions">
              <a
                className="haw-action haw-call"
                href={`tel:${number}`}
                aria-label={`Call ${number}`}
              >
                <Phone size={16} />
                <span>Call</span>
              </a>
              <a
                className="haw-action haw-whatsapp"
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
  );
}

function VerseGroup({ title, verses, start }) {
  return (
    <section className="haw-verse-group">
      <h3 className="haw-testament-title">{title}</h3>
      <div className="haw-verses-grid">
        {verses.map((verse, index) => (
          <article className="haw-verse-card" key={verse.reference}>
            <span className="haw-verse-number">
              {String(start + index).padStart(2, "0")}
            </span>
            <div className="haw-verse-content">
              <h4>{verse.reference}</h4>
              <p>“{verse.text}”</p>
            </div>
            <Cross className="haw-verse-cross" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function HusbandAndWifePage() {
  const [activeTestament, setActiveTestament] = useState("old");

  const firstParagraphs = [
    "Marriage is a precious relationship established by God. A husband and wife are called to walk together in love, faithfulness, understanding and mutual respect. A blessed married life is not built only upon wealth, beauty, comfort or worldly achievements. It is built upon commitment, patience, forgiveness, honesty, prayer and the willingness to care for one another through every season of life.",
    "Every married couple desires joy, peace, happiness, unity, good health and a secure future. Yet marriage can also face challenges such as misunderstandings, financial pressures, differences in opinions, work responsibilities, parenting difficulties and emotional struggles. These challenges should not become reasons to give up on love. With God's guidance, humility and sincere effort, couples can learn to resolve disagreements and strengthen their relationship.",
    "The Bible teaches husbands to love their wives sacrificially and wives to respect their husbands. Both are called to honour one another and to live in a spirit of love. Marriage should be a partnership in which neither person seeks to dominate or belittle the other, but both work together for the good of their family.",
    "A peaceful marriage requires good communication. Couples should listen patiently, speak kindly, avoid hurtful words, forgive sincerely and make important decisions together. They should support each other's dreams, share responsibilities and remain faithful during difficult times. Praying together and reading God's Word can also strengthen their spiritual bond.",
  ];

  const secondParagraphs = [
    "Dear husband and wife, never allow pride, anger, jealousy or unforgiveness to destroy the precious relationship you share. Remember the promises and commitments you made to one another. Make time for each other, express appreciation and continue to show love through your daily actions.",
    "At INTERNATIONAL PRAYER LINE – GOD’S FAMILY, we desire to pray for married couples who are seeking God's guidance, healing, unity and blessings. If your marriage is facing difficulties, you are welcome to share your prayer request with us. Where there is abuse or danger, please seek safety and appropriate support.",
    "May the Lord bless your married life with love, joy, peace, understanding, faithfulness and a lasting commitment to one another.",
  ];

  return (
    <main className="haw-page">
      <section className="haw-hero">
        <div className="haw-hero-decoration haw-decoration-one" />
        <div className="haw-hero-decoration haw-decoration-two" />
        <div className="haw-hero-content">
          <span className="haw-hero-label">
           FAMILY BLESSING
          </span>
          <span className="haw-hero-divider" />
          <p className="haw-hero-submenu">HUSBAND AND WIFE</p>
          <p className="haw-hero-brand">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </p>
          <h1>God's Blessings for a Joyful and Peaceful Married Life</h1>
          <div className="haw-hero-bottom">
            <HeartHandshake size={20} />
            <span>Love • Faithfulness • Understanding • Mutual Respect</span>
          </div>
        </div>
      </section>

      <section className="haw-intro-section haw-container">
        <div className="haw-section-kicker">
          <Heart size={18} />
          <span>HUSBAND AND WIFE</span>
        </div>
        <div className="haw-intro-layout">
          <div className="haw-intro-mark">
            <HeartHandshake size={64} strokeWidth={1.25} />
            <span>Marriage</span>
          </div>
          <div className="haw-intro-copy">
            {firstParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="haw-video-section">
        <div className="haw-container haw-video-layout">
          <div className="haw-video-side">
            <VideoGrid items={videos.slice(0, 4)} label="First four marriage videos" />
          </div>
          <div className="haw-video-copy">
            <span className="haw-copy-icon">
              <BookOpen size={23} />
            </span>
            {secondParagraphs.slice(0, 1).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="haw-container haw-video-layout haw-video-layout-second">
          <div className="haw-video-copy">
            <span className="haw-copy-icon">
              <HeartHandshake size={23} />
            </span>
            {secondParagraphs.slice(1).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="haw-video-side">
            <VideoGrid items={videos.slice(4, 8)} label="Second four marriage videos" />
          </div>
        </div>
      </section>

      <section className="haw-contact-section haw-container">
        <div className="haw-section-heading">
          <span className="haw-heading-icon">
            <HandHeart size={25} />
          </span>
          <div>
            <span className="haw-section-kicker">WE ARE HERE TO PRAY WITH YOU</span>
            <h2>Prayer Support</h2>
          </div>
        </div>
        <div className="haw-contact-grid">
          <ContactPanel heading="PRAYER FOR DELIVERANCE -" icon={ShieldCheck} />
          <ContactPanel heading="PRAYER FOR HEALING -" icon={HeartHandshake} />
        </div>
      </section>

      <section className="haw-bible-section">
        <div className="haw-container">
          <div className="haw-section-heading haw-bible-heading">
            <span className="haw-heading-icon">
              <BookOpen size={25} />
            </span>
            <div>
              <span className="haw-section-kicker">GOD'S WORD FOR MARRIAGE</span>
              <h2>20 Important Bible Verses for Husband and Wife (KJV)</h2>
            </div>
          </div>

          <div className="haw-bible-tabs">
            <button
              type="button"
              className={activeTestament === "old" ? "active" : ""}
              onClick={() => setActiveTestament("old")}
            >
              Old Testament – 10 Bible Verses
              <ChevronDown size={16} />
            </button>
            <button
              type="button"
              className={activeTestament === "new" ? "active" : ""}
              onClick={() => setActiveTestament("new")}
            >
              New Testament – 10 Bible Verses
              <ChevronDown size={16} />
            </button>
          </div>

          {activeTestament === "old" ? (
            <VerseGroup
              title="Old Testament – 10 Bible Verses"
              verses={oldTestament}
              start={1}
            />
          ) : (
            <VerseGroup
              title="New Testament – 10 Bible Verses"
              verses={newTestament}
              start={11}
            />
          )}
        </div>
      </section>

      <section className="haw-prayer-section haw-container">
        <div className="haw-prayer-card">
          <div className="haw-prayer-title">
            <span className="haw-prayer-icon">
              <HeartHandshake size={28} />
            </span>
            <div>
              <span className="haw-section-kicker">LET US PRAY TOGETHER</span>
              <h2>A Prayer for Husband and Wife</h2>
            </div>
          </div>

          <div className="haw-prayer-text">
            <p>Heavenly Father,</p>
            <p>
              We thank You for the sacred relationship of marriage. We pray in
              the precious name of Jesus Christ for every husband and wife who
              desires to build a joyful, peaceful and blessed married life.
            </p>
            <p>
              Lord, fill their hearts with genuine love, patience, faithfulness
              and understanding. Help them to respect one another, listen to one
              another and communicate with kindness. Remove bitterness, pride,
              jealousy and unforgiveness from their relationship.
            </p>
            <p>
              Father, strengthen couples who are facing misunderstandings,
              financial difficulties, emotional pain or other challenges. Give
              them wisdom to resolve their problems peacefully and courage to
              seek appropriate help when needed. Restore trust where it has been
              damaged and guide them towards healing and reconciliation wherever
              it is safe.
            </p>
            <p>
              Bless their work, health, home and family responsibilities. Help
              them to support one another's dreams and to make decisions
              together. May their marriage become an example of commitment,
              kindness and Christian love.
            </p>
            <p>
              Keep their hearts close to You and help them to pray together and
              grow in faith. May their home be filled with joy, peace, respect
              and gratitude. In the mighty name of Jesus Christ, we pray.{" "}
              <strong>AMEN.</strong>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

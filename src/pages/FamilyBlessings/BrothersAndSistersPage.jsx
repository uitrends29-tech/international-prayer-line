
import { useState } from "react";
import {
  Heart,
  HeartHandshake,
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  PlayCircle,
  UsersRound,
  HandHeart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import "../../styles/pages/familyBlessings/HusbandAndWifePage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videos = [
  "Ek06-Jf9T5c",
  "rizqL-RqhyY",
  "nJ-1AFHEi5I",
  "GS2J-7-ahPE",
  "GeX43TroSHc",
  "GeX43TroSHc",
  "jc0hR9LBlag",
  "if7f66eewpI",
];

const oldTestament = [
  {
    reference: "Genesis 13:8",
    text: "And Abram said unto Lot, Let there be no strife, I pray thee, between me and thee, and between my herdmen and thy herdmen; for we be brethren.",
  },
  {
    reference: "Genesis 45:15",
    text: "Moreover he kissed all his brethren, and wept upon them: and after that his brethren talked with him.",
  },
  {
    reference: "Leviticus 19:18",
    text: "Thou shalt not avenge, nor bear any grudge against the children of thy people, but thou shalt love thy neighbour as thyself: I am the LORD.",
  },
  {
    reference: "Psalm 133:1",
    text: "Behold, how good and how pleasant it is for brethren to dwell together in unity!",
  },
  {
    reference: "Proverbs 10:12",
    text: "Hatred stirreth up strifes: but love covereth all sins.",
  },
  {
    reference: "Proverbs 15:1",
    text: "A soft answer turneth away wrath: but grievous words stir up anger.",
  },
  {
    reference: "Proverbs 17:17",
    text: "A friend loveth at all times, and a brother is born for adversity.",
  },
  {
    reference: "Proverbs 18:19",
    text: "A brother offended is harder to be won than a strong city: and their contentions are like the bars of a castle.",
  },
  {
    reference: "Proverbs 27:10",
    text: "Thine own friend, and thy father's friend, forsake not; neither go into thy brother's house in the day of thy calamity: for better is a neighbour that is near than a brother far off.",
  },
  {
    reference: "Ecclesiastes 4:9–10",
    text: "Two are better than one; because they have a good reward for their labour.\nFor if they fall, the one will lift up his fellow: but woe to him that is alone when he falleth; for he hath not another to help him up.",
  },
];

const newTestament = [
  {
    reference: "Matthew 5:9",
    text: "Blessed are the peacemakers: for they shall be called the children of God.",
  },
  {
    reference: "John 13:34",
    text: "A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another.",
  },
  {
    reference: "Romans 12:10",
    text: "Be kindly affectioned one to another with brotherly love; in honour preferring one another;",
  },
  {
    reference: "Romans 12:16",
    text: "Be of the same mind one toward another. Mind not high things, but condescend to men of low estate. Be not wise in your own conceits.",
  },
  {
    reference: "Romans 12:18",
    text: "If it be possible, as much as lieth in you, live peaceably with all men.",
  },
  {
    reference: "1 Corinthians 12:26",
    text: "And whether one member suffer, all the members suffer with it; or one member be honoured, all the members rejoice with it.",
  },
  {
    reference: "Galatians 6:2",
    text: "Bear ye one another's burdens, and so fulfil the law of Christ.",
  },
  {
    reference: "Ephesians 4:32",
    text: "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you.",
  },
  {
    reference: "Philippians 2:3",
    text: "Let nothing be done through strife or vainglory; but in lowliness of mind let each esteem other better than themselves.",
  },
  {
    reference: "1 John 4:11",
    text: "Beloved, if God so loved us, we ought also to love one another.",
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
          key={`${video}-${index}`}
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
              <p style={{ whiteSpace: "pre-line" }}>“{verse.text}”</p>
            </div>
            <Cross className="haw-verse-cross" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function BrothersAndSistersPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  const introduction = [
    "Brothers and sisters share a special relationship within a family. They grow together, share memories, learn from one another and often support one another through different stages of life. Their relationship can become a lifelong source of encouragement, friendship and strength.",
    "God desires brothers and sisters to live in love, unity, kindness and mutual respect. A family becomes stronger when siblings encourage one another instead of competing destructively, forgive one another instead of holding grudges, and celebrate one another's achievements instead of becoming jealous.",
    "However, disagreements may arise among brothers and sisters because of misunderstandings, differences in opinions, financial matters, property issues, comparisons by family members or feelings of unfair treatment. Sometimes small disagreements develop into long-lasting bitterness and separation. Such conflicts can deeply hurt parents and affect the peace of the entire family.",
    "The Bible gives us examples of the importance of sibling relationships. It also warns us against jealousy, hatred and anger. We are encouraged to love one another, forgive one another and pursue peace. Every brother and sister should remember that family relationships are more valuable than pride, temporary disagreements or material possessions.",
  ];

  const firstVideoContent = [
    "As siblings grow older, their responsibilities may change, but their opportunity to show love and care for one another remains. They can support their parents, encourage one another's families, help during difficult times and remain connected through prayer and communication.",
  ];

  const secondVideoContent = [
    "Dear brothers and sisters, do not allow jealousy, competition or unforgiveness to destroy your relationship. Be happy when your siblings succeed, comfort them when they suffer and respect their different responsibilities and circumstances. If reconciliation is possible and safe, take the first step with humility and kindness.",
    "At INTERNATIONAL PRAYER LINE – GOD’S FAMILY, we desire to pray for unity, reconciliation and blessings among brothers and sisters. May every sibling relationship be strengthened through God's love.",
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
          <p className="haw-hero-submenu">
            BROTHERS AND SISTERS
          </p>
          <p className="haw-hero-brand">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </p>
          <h1>Love, Unity and Blessings Among Brothers and Sisters</h1>
          <div className="haw-hero-bottom">
            <HeartHandshake size={20} />
            <span>Love • Unity • Forgiveness • Mutual Respect</span>
          </div>
        </div>
      </section>

      <section className="haw-intro-section haw-container">
        <div className="haw-section-kicker">
          <Heart size={18} />
          <span>BROTHERS AND SISTERS</span>
        </div>

        <div className="haw-intro-layout">
          <div className="haw-intro-mark">
            <UsersRound size={64} strokeWidth={1.25} />
            <span>Family Unity</span>
          </div>

          <div className="haw-intro-copy">
            {introduction.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="haw-video-section">
        <div className="haw-container haw-video-layout">
          <div className="haw-video-side">
            <VideoGrid
              items={videos.slice(0, 4)}
              label="First four brothers and sisters videos"
            />
          </div>

          <div className="haw-video-copy">
            <span className="haw-copy-icon">
              <BookOpen size={23} />
            </span>
            {firstVideoContent.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="haw-container haw-video-layout haw-video-layout-second">
          <div className="haw-video-copy">
            <span className="haw-copy-icon">
              <HeartHandshake size={23} />
            </span>
            {secondVideoContent.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="haw-video-side">
            <VideoGrid
              items={videos.slice(4, 8)}
              label="Second four brothers and sisters videos"
            />
          </div>
        </div>
      </section>

      <section className="haw-contact-section haw-container">
        <div className="haw-section-heading">
          <span className="haw-heading-icon">
            <HandHeart size={25} />
          </span>
          <div>
            <span className="haw-section-kicker">
              WE ARE HERE TO PRAY WITH YOU
            </span>
            <h2>Prayer Support</h2>
          </div>
        </div>

        <div className="haw-contact-grid">
          <ContactPanel heading="PRAYER AND MIRACLE -" icon={Sparkles} />
          <ContactPanel heading="PRAYER AND DELIVERANCE -" icon={ShieldCheck} />
        </div>
      </section>

      <section className="haw-bible-section">
        <div className="haw-container">
          <div className="haw-section-heading haw-bible-heading">
            <span className="haw-heading-icon">
              <BookOpen size={25} />
            </span>
            <div>
              <span className="haw-section-kicker">
                GOD'S WORD FOR SIBLINGS
              </span>
              <h2>20 Important Bible Verses About Brothers and Sisters (KJV)</h2>
            </div>
          </div>

          <div className="haw-bible-tabs">
            <button
              type="button"
              className={activeTestament === "old" ? "active" : ""}
              onClick={() => setActiveTestament("old")}
            >
              Old Testament – 10 Bible Verses
            </button>
            <button
              type="button"
              className={activeTestament === "new" ? "active" : ""}
              onClick={() => setActiveTestament("new")}
            >
              New Testament – 10 Bible Verses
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
              <span className="haw-section-kicker">
                LET US PRAY TOGETHER
              </span>
              <h2>A Prayer for Brothers and Sisters</h2>
            </div>
          </div>

          <div className="haw-prayer-text">
            <p>Heavenly Father,</p>

            <p>
              Thank You for the gift of brothers and sisters. We pray in the
              precious name of Jesus Christ for every family whose siblings are
              experiencing misunderstanding, jealousy, division, bitterness or
              separation.
            </p>

            <p>
              Lord, bring love where there is hatred, forgiveness where there
              is resentment, and understanding where there is disagreement.
              Help brothers and sisters to respect one another and to value
              their family relationship.
            </p>

            <p>
              Remove pride, selfishness and unnecessary competition from their
              hearts. Teach them to celebrate one another's blessings, support
              one another during difficult times and care for their parents
              together.
            </p>

            <p>
              Father, bless every brother and sister with good health, wisdom,
              peace and success in their lives. Guide them in their education,
              work, marriages and family responsibilities. May they remain a
              source of encouragement to one another.
            </p>

            <p>
              Where relationships have been broken, guide them towards healing
              and reconciliation wherever it is safe and appropriate. Let Your
              love unite their hearts.
            </p>

            <p>
              In the mighty name of Jesus Christ, we pray.{" "}
              <strong>AMEN.</strong>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

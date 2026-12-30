
import { useState } from "react";
import {
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  ShieldCheck,
  Sparkles,
  GraduationCap,
} from "lucide-react";

import "../../styles/pages/familyBlessings/HusbandAndWifePage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videos = [
  "rXt5JiR2Na0",
  "fjkaSCfCtrU",
  "dNkdTGQOWNg",
  "NMlxBeEbNkE",
  "aaeVuGfzA5U",
  "BSJmJI6pbVQ",
  "ONsOgZ_XiNQ",
  "CeBrrIAWZAU",
];

const oldTestamentVerses = [
  {
    reference: "Psalm 25:4–5",
    text: "Shew me thy ways, O LORD; teach me thy paths.\nLead me in thy truth, and teach me: for thou art the God of my salvation; on thee do I wait all the day.",
  },
  {
    reference: "Psalm 32:8",
    text: "I will instruct thee and teach thee in the way which thou shalt go: I will guide thee with mine eye.",
  },
  {
    reference: "Psalm 37:4",
    text: "Delight thyself also in the LORD; and he shall give thee the desires of thine heart.",
  },
  {
    reference: "Psalm 37:5",
    text: "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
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
    reference: "Proverbs 16:3",
    text: "Commit thy works unto the LORD, and thy thoughts shall be established.",
  },
  {
    reference: "Proverbs 18:22",
    text: "Whoso findeth a wife findeth a good thing, and obtaineth favour of the LORD.",
  },
  {
    reference: "Jeremiah 29:11",
    text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
  },
  {
    reference: "Ecclesiastes 12:1",
    text: "Remember now thy Creator in the days of thy youth, while the evil days come not, nor the years draw nigh, when thou shalt say, I have no pleasure in them;",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 6:33",
    text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
  },
  {
    reference: "Romans 12:2",
    text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
  },
  {
    reference: "1 Corinthians 13:4–5",
    text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,\nDoth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;",
  },
  {
    reference: "1 Corinthians 16:14",
    text: "Let all your things be done with charity.",
  },
  {
    reference: "Ephesians 2:10",
    text: "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
  },
  {
    reference: "Philippians 1:6",
    text: "Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ:",
  },
  {
    reference: "Philippians 4:13",
    text: "I can do all things through Christ which strengtheneth me.",
  },
  {
    reference: "Colossians 3:17",
    text: "And whatsoever ye do in word or deed, do all in the name of the Lord Jesus, giving thanks to God and the Father by him.",
  },
  {
    reference: "James 1:5",
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  },
  {
    reference: "1 Timothy 4:12",
    text: "Let no man despise thy youth; but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity.",
  },
];

const prayerParagraphs = [
  "We thank You for every young person and for the future You have placed before them. We come before You in the precious name of Jesus Christ, asking for Your wisdom, guidance and blessings upon their lives.",
  "Lord, bless students with understanding, concentration, discipline and success in their education. Help them to use their talents and abilities wisely. Guide graduates and job seekers towards suitable opportunities. Give them courage to overcome disappointments and strength to continue working towards their goals.",
  "Father, protect young people from harmful influences, wrong decisions, destructive habits and relationships that may lead them away from Your truth. Help them to develop good character, honesty, patience, humility and responsibility.",
  "Lord, we also pray for those who are waiting for a suitable life partner. Guide them to make wise decisions. Help them to recognise the importance of faithfulness, love, mutual respect, emotional maturity and shared values. Prepare them to become responsible and loving partners themselves.",
  "Bless those who are preparing for marriage and guide their families towards understanding and peace. Comfort those who are experiencing disappointment or loneliness, and remind them that their worth is found in Your love.",
  "Father, lead every young person according to Your wisdom. Bless their education, career, relationships, health and spiritual life. May their future be meaningful and may their lives bring glory to Your holy name.",
];

function ContactPanel({ heading }) {
  return (
    <div className="haw-contact-panel">
      <div className="haw-contact-heading">
        <span className="haw-contact-icon">
          <Phone size={21} />
        </span>

        <div>
          <h3>{heading}</h3>
          <p className="haw-contact-subtitle">WhatsApp No.</p>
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
                <Phone size={15} />
                <span>Call</span>
              </a>

              <a
                className="haw-action haw-whatsapp"
                href={`https://wa.me/${number.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoGrid({ items }) {
  return (
    <div className="haw-video-grid">
      {items.map((video, index) => (
        <div className="haw-video-card" key={`${video}-${index}`}>
          <div className="haw-video-frame">
            <iframe
              src={`https://www.youtube.com/embed/${video}`}
              title={`Bright Future and Life Partner video ${index + 1}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BrightFutureAndLifePartnerPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <div className="haw-page">
      <section className="haw-hero">
        <div className="haw-hero-pattern" />

        <div className="haw-hero-decoration">
          <GraduationCap />
        </div>

        <div className="haw-hero-content">
          <span className="haw-hero-label">
            FAMILY BLESSINGS
          </span>

          <h1>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h1>

          <div className="haw-hero-divider" />

          <p className="haw-hero-tagline">
            God's Guidance for a Bright Future and a Suitable Life Partner
          </p>
        </div>

        <div className="haw-hero-bottom">
          <span>
            <Sparkles size={16} />
            FAMILY BLESSINGS
          </span>
        </div>
      </section>

      <section className="haw-intro-section">
        <div className="container">
          <div className="haw-intro-layout">
            <div className="haw-intro-mark">
              <GraduationCap size={42} />
            </div>

            <div className="haw-intro-copy">
              <div className="haw-section-heading">
                <span className="haw-heading-icon">
                  <HandHeart size={22} />
                </span>

                <div>
                  <span className="haw-section-kicker">
                    SUBMENU 5: BRIGHT FUTURE AND LIFE PARTNER
                  </span>

                  <h2>
                    God's Guidance for a Bright Future and a Suitable Life Partner
                  </h2>
                </div>
              </div>

              <p>
                Every young person dreams of a bright and meaningful future.
                Students desire good education and excellent opportunities.
                Graduates seek suitable employment and a successful career.
                Young professionals want to develop their abilities and
                achieve their goals. Many also desire a loving, faithful and
                suitable life partner with whom they can build a peaceful
                and blessed family.
              </p>

              <p>
                The years of youth are important because the decisions made
                during this season can influence many areas of life.
                Therefore, young people need wisdom, guidance, discipline
                and a strong foundation in the Word of God. They should
                learn to make responsible decisions, develop good
                character, respect others and use their talents for
                meaningful purposes.
              </p>

              <p>
                A bright future is not simply about obtaining a high-paying
                job, becoming wealthy or achieving social recognition. It
                also means growing in wisdom, integrity, faith,
                responsibility and compassion. A truly meaningful life
                includes a good relationship with God, a willingness to
                serve others and the ability to face challenges with
                courage.
              </p>

              <p>
                Choosing a life partner is also one of the most important
                decisions in life. Marriage should not be based only on
                physical appearance, wealth, social status or temporary
                emotions. A suitable life partner should be someone with
                whom a person can build a relationship based on love,
                trust, respect, faithfulness, understanding and shared
                values.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="haw-video-section">
        <div className="container">
          <div className="haw-video-layout">
            <div className="haw-video-side">
              <div className="haw-video-heading">
                <PlayCircle size={23} />
                <h2>Bright Future and Life Partner</h2>
              </div>

              <VideoGrid items={videos.slice(0, 4)} />
            </div>

            <div className="haw-video-copy">
              <span className="haw-copy-icon">
                <HandHeart size={24} />
              </span>

              <p>
                Young people should take sufficient time to understand one
                another before making a lifelong commitment. They should
                consider character, spiritual values, emotional maturity,
                responsibility, communication and family expectations.
                They should also seek God's wisdom and listen to the
                guidance of trustworthy and mature people.
              </p>
            </div>
          </div>

          <div className="haw-video-layout haw-video-layout-second">
            <div className="haw-video-copy">
              <span className="haw-copy-icon">
                <ShieldCheck size={24} />
              </span>

              <p>
                The Bible encourages us to commit our ways to the Lord and
                trust Him to direct our paths. This does not mean that
                every decision will be free from difficulties, but it
                reminds us that we can seek God's wisdom at every stage
                of life.
              </p>

              <p>
                Dear young friend, do not become discouraged if your
                career or marriage plans are taking longer than expected.
                Your worth is not determined by your job, income, marital
                status or the opinions of others. Continue learning,
                growing, praying and preparing yourself for the
                responsibilities ahead.
              </p>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we desire to pray for students, graduates, young
                professionals and those seeking a suitable life partner.
                May the Lord guide your decisions, strengthen your
                character and lead you towards a meaningful future.
              </p>
            </div>

            <div className="haw-video-side">
              <div className="haw-video-heading">
                <PlayCircle size={23} />
                <h2>Faith and Guidance</h2>
              </div>

              <VideoGrid items={videos.slice(4, 8)} />
            </div>
          </div>
        </div>
      </section>

      <section className="haw-contact-section">
        <div className="container">
          <div className="haw-contact-grid">
            <ContactPanel heading="EMERGENCY PAYER SUPPORT -" />
            <ContactPanel heading="EMERGENCY PAYER SUPPORT NUMBER -" />
          </div>
        </div>
      </section>

      <section className="haw-bible-section">
        <div className="container">
          <div className="haw-section-heading">
            <span className="haw-heading-icon">
              <BookOpen size={22} />
            </span>

            <div>
              <span className="haw-section-kicker">
                BIBLE VERSES
              </span>

              <h2>
                20 Important Bible Verses About a Bright Future and Life Partner (KJV)
              </h2>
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

          <div className="haw-verses-grid">
            {verses.map((verse, index) => (
              <article
                className="haw-verse-card"
                key={verse.reference}
              >
                <span className="haw-verse-number">
                  {activeTestament === "old" ? index + 1 : index + 11}
                </span>

                <div className="haw-verse-content">
                  <h3>{verse.reference}</h3>
                  <p>{verse.text}</p>
                </div>

                <Cross
                  className="haw-verse-cross"
                  size={18}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="haw-prayer-section">
        <div className="container">
          <div className="haw-prayer-content">
            <div className="haw-prayer-icon">
              <HandHeart size={30} />
            </div>

            <div>
              <span className="haw-section-kicker">
                PRAYER
              </span>

              <h2>
                A Prayer for a Bright Future and Suitable Life Partner
              </h2>

              <div className="haw-prayer-text">
                <p>Heavenly Father,</p>

                {prayerParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <p>
                  In the mighty and precious name of Jesus Christ, we pray.
                </p>

                <p>
                  <strong>AMEN.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

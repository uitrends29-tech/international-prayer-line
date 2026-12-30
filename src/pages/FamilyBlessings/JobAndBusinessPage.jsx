
import { useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  PlayCircle,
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
  "kw9t2Oqkeko",
  "Y0fhY8afawM",
  "bwcszU2prXc",
  "XMY1orxkY58",
  "WSTi_egL6_M",
  "iO0PSmZu39s",
  "DIH2tBecB2M",
  "-3NDPEprrGQ",
];

const oldTestamentVerses = [
  {
    reference: "Deuteronomy 8:18",
    text: "But thou shalt remember the LORD thy God: for it is he that giveth thee power to get wealth, that he may establish his covenant which he sware unto thy fathers, as it is this day.",
  },
  {
    reference: "Psalm 90:17",
    text: "And let the beauty of the LORD our God be upon us: and establish thou the work of our hands upon us; yea, the work of our hands establish thou it.",
  },
  {
    reference: "Psalm 128:2",
    text: "For thou shalt eat the labour of thine hands: happy shalt thou be, and it shall be well with thee.",
  },
  {
    reference: "Proverbs 10:4",
    text: "He becometh poor that dealeth with a slack hand: but the hand of the diligent maketh rich.",
  },
  {
    reference: "Proverbs 11:1",
    text: "A false balance is abomination to the LORD: but a just weight is his delight.",
  },
  {
    reference: "Proverbs 12:11",
    text: "He that tilleth his land shall be satisfied with bread: but he that followeth vain persons is void of understanding.",
  },
  {
    reference: "Proverbs 13:11",
    text: "Wealth gotten by vanity shall be diminished: but he that gathereth by labour shall increase.",
  },
  {
    reference: "Proverbs 14:23",
    text: "In all labour there is profit: but the talk of the lips tendeth only to penury.",
  },
  {
    reference: "Proverbs 16:3",
    text: "Commit thy works unto the LORD, and thy thoughts shall be established.",
  },
  {
    reference: "Proverbs 22:29",
    text: "Seest thou a man diligent in his business? he shall stand before kings; he shall not stand before mean men.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 6:33",
    text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
  },
  {
    reference: "Luke 16:10",
    text: "He that is faithful in that which is least is faithful also in much: and he that is unjust in the least is unjust also in much.",
  },
  {
    reference: "John 6:27",
    text: "Labour not for the meat which perisheth, but for that meat which endureth unto everlasting life, which the Son of man shall give unto you: for him hath God the Father sealed.",
  },
  {
    reference: "Romans 12:11",
    text: "Not slothful in business; fervent in spirit; serving the Lord;",
  },
  {
    reference: "1 Corinthians 10:31",
    text: "Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God.",
  },
  {
    reference: "1 Corinthians 15:58",
    text: "Therefore, my beloved brethren, be ye stedfast, unmoveable, always abounding in the work of the Lord, forasmuch as ye know that your labour is not in vain in the Lord.",
  },
  {
    reference: "Ephesians 6:7",
    text: "With good will doing service, as to the Lord, and not to men:",
  },
  {
    reference: "Colossians 3:23–24",
    text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men;\nKnowing that of the Lord ye shall receive the reward of the inheritance: for ye serve the Lord Christ.",
  },
  {
    reference: "2 Thessalonians 3:10",
    text: "For even when we were with you, this we commanded you, that if any would not work, neither should he eat.",
  },
  {
    reference: "Philippians 4:19",
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
];

const prayerParagraphs = [
  "We come before You in the precious name of Jesus Christ, bringing every job seeker, employee, professional, entrepreneur and business owner into Your presence.",
  "Lord, remember those who are unemployed and searching for suitable work. Open appropriate opportunities for them according to Your will. Give them confidence, wisdom, patience and strength during their search. Guide them towards workplaces where they can work with dignity, honesty and peace.",
  "Father, bless those who are already employed. Help them to perform their duties faithfully, develop their skills and maintain good relationships with their colleagues and superiors. Protect them from unfair treatment and give them wisdom when facing workplace challenges.",
  "Lord, we pray for business owners and entrepreneurs. Grant them good ideas, wise decisions, honest customers, responsible employees and sustainable growth. Help them to manage their finances carefully, overcome difficulties and conduct their businesses with integrity.",
  "Provide for families who are facing financial struggles. Give them wisdom to manage their responsibilities and courage to move forward. May their work become a blessing to their families and an opportunity to serve others.",
  "We commit our work, plans and future into Your hands. In the mighty name of Jesus Christ, we pray.",
];

const videoGroups = [videos.slice(0, 4), videos.slice(4, 8)];

function ContactPanel({ heading, icon: Icon }) {
  return (
    <div className="haw-contact-panel">
      <div className="haw-contact-heading">
        <span className="haw-contact-icon">
          <Icon size={21} />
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
              title={`Job and Business video ${index + 1}`}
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

export default function JobAndBusinessPage() {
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
          <BriefcaseBusiness />
        </div>

        <div className="haw-hero-content">
          <span className="haw-hero-label">
            FAMILY BLESSINGS
          </span>

          <h1>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h1>

          <div className="haw-hero-divider" />

          <p className="haw-hero-tagline">
            God's Guidance and Blessings in Job and Business
          </p>
        </div>

        <div className="haw-hero-bottom">
          <span>
            <Sparkles size={16} />
            Job and Business Blessings
          </span>
        </div>
      </section>

      <section className="haw-intro-section">
        <div className="container">
          <div className="haw-intro-layout">
            <div className="haw-intro-mark">
              <Building2 size={42} />
            </div>

            <div className="haw-intro-copy">
              <div className="haw-section-heading">
                <span className="haw-heading-icon">
                  <BriefcaseBusiness size={22} />
                </span>
                <div>
                  <span className="haw-section-kicker">
                    SUBMENU 4: JOB AND BUSINESS
                  </span>
                  <h2>God's Guidance and Blessings in Job and Business</h2>
                </div>
              </div>

              <p>
                Work and business are important parts of our daily lives.
                Through employment and business activities, people provide
                for their families, develop their abilities, serve society
                and contribute to the needs of others. The Bible encourages
                us to work diligently, honestly and faithfully, recognising
                that our abilities and opportunities are gifts from God.
              </p>

              <p>
                Every employee desires a good job, a stable income, a
                healthy working environment, professional growth and
                appreciation for their efforts. Similarly, every business
                owner hopes for wisdom, customers, opportunities, financial
                stability, growth and success. These desires are
                understandable, especially when families depend upon their
                income for their daily needs.
              </p>

              <p>
                However, employment and business can bring many challenges.
                Some people struggle to find suitable jobs. Others face
                workplace pressure, unemployment, delayed salaries,
                difficult colleagues or uncertainty about their careers.
                Business owners may experience financial losses,
                competition, debts, reduced customers, unexpected expenses
                and difficult decisions.
              </p>

              <p>
                During such times, we must seek God's guidance and remain
                faithful in our responsibilities. Prayer should be
                accompanied by honest work, careful planning, wise
                financial decisions, continuous learning and responsible
                management. We should never pursue success through
                dishonesty, exploitation, bribery or unfair practices.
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
                <h2>Job and Business</h2>
              </div>
              <VideoGrid items={videoGroups[0]} />
            </div>

            <div className="haw-video-copy">
              <span className="haw-copy-icon">
                <HandHeart size={24} />
              </span>
              <p>
                God's blessings are not measured only by financial wealth.
                They include wisdom, integrity, contentment, good
                relationships, opportunities to serve others and the
                ability to provide for our families. A successful person
                should also remember to remain humble, generous and
                thankful.
              </p>
            </div>
          </div>

          <div className="haw-video-layout haw-video-layout-second">
            <div className="haw-video-copy">
              <span className="haw-copy-icon">
                <ShieldCheck size={24} />
              </span>
              <p>
                Dear friend, if you are unemployed, searching for a better
                opportunity or struggling in your business, do not lose
                hope. Pray for God's direction, improve your skills, seek
                wise advice and continue taking responsible steps. Trust
                that the Lord can guide you through uncertain
                circumstances.
              </p>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we desire to pray for employees, job seekers, professionals,
                entrepreneurs, business owners and families facing
                financial challenges. May the Lord grant you wisdom,
                diligence, integrity and opportunities to move forward.
              </p>
            </div>

            <div className="haw-video-side">
              <div className="haw-video-heading">
                <PlayCircle size={23} />
                <h2>Prayer, Faith and Work</h2>
              </div>
              <VideoGrid items={videoGroups[1]} />
            </div>
          </div>
        </div>
      </section>

      <section className="haw-contact-section">
        <div className="container">
          <div className="haw-section-heading">
            <span className="haw-heading-icon">
              <Phone size={22} />
            </span>
            <div>
              <span className="haw-section-kicker">
                WE ARE HERE TO PRAY WITH YOU
              </span>
              <h2>Prayer Contact</h2>
            </div>
          </div>

          <div className="haw-contact-grid">
            <ContactPanel
              heading="PRAYER AND HEALING -"
              icon={HandHeart}
            />
            <ContactPanel
              heading="EMERGENCY PAYER HELP -"
              icon={Phone}
            />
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
                GOD'S WORD FOR OUR WORK
              </span>
              <h2>20 Important Bible Verses About Job and Business Blessings (KJV)</h2>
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
              <article className="haw-verse-card" key={verse.reference}>
                <span className="haw-verse-number">
                  {activeTestament === "old" ? index + 1 : index + 11}
                </span>

                <div className="haw-verse-content">
                  <h3>{verse.reference}</h3>
                  <p>{verse.text}</p>
                </div>

                <Cross className="haw-verse-cross" size={18} />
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
                LET US PRAY TOGETHER
              </span>
              <h2>A Prayer for Job and Business Blessings</h2>

              <div className="haw-prayer-text">
                <p>Heavenly Father,</p>

                {prayerParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <p><strong>AMEN.</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

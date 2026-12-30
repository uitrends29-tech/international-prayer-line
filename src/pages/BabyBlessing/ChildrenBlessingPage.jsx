
import { useState } from "react";
import {
  Heart,
  BookOpen,
  ShieldCheck,
  GraduationCap,
  Star,
  Phone,
  MessageCircle,
} from "lucide-react";

import "../../styles/pages/babyBlessing/ChildrenBlessingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  [
    "8Y0Rt9Sx74o",
    "3ej2pzI5p9o",
    "tfzhCTMI2ZQ",
    "qM1_W2_V6qk",
  ],
  [
    "dRZiCMUSNE4",
    "TTRADKLAuyg",
    "jqQ2zz9mZhE",
    "2Qly1mR7kBs",
  ],
];

const oldTestament = [
  {
    reference: "Deuteronomy 6:6",
    text: "And these words, which I command thee this day, shall be in thine heart:",
  },
  {
    reference: "Deuteronomy 6:7",
    text: "And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  {
    reference: "Joshua 1:9",
    text: "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
  },
  {
    reference: "Psalm 23:1",
    text: "The LORD is my shepherd; I shall not want.",
  },
  {
    reference: "Psalm 91:11",
    text: "For he shall give his angels charge over thee, to keep thee in all thy ways.",
  },
  {
    reference: "Psalm 119:9",
    text: "Wherewithal shall a young man cleanse his way? by taking heed thereto according to thy word.",
  },
  {
    reference: "Proverbs 1:8",
    text: "My son, hear the instruction of thy father, and forsake not the law of thy mother:",
  },
  {
    reference: "Proverbs 3:5",
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
  },
  {
    reference: "Proverbs 22:6",
    text: "Train up a child in the way he should go: and when he is old, he will not depart from it.",
  },
  {
    reference: "Isaiah 54:13",
    text: "And all thy children shall be taught of the LORD; and great shall be the peace of thy children.",
  },
];

const newTestament = [
  {
    reference: "Matthew 5:16",
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Matthew 19:14",
    text: "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
  },
  {
    reference: "Luke 2:40",
    text: "And the child grew, and waxed strong in spirit, filled with wisdom: and the grace of God was upon him.",
  },
  {
    reference: "Luke 2:52",
    text: "And Jesus increased in wisdom and stature, and in favour with God and man.",
  },
  {
    reference: "Ephesians 6:1",
    text: "Children, obey your parents in the Lord: for this is right.",
  },
  {
    reference: "Ephesians 6:2",
    text: "Honour thy father and mother; which is the first commandment with promise;",
  },
  {
    reference: "Philippians 4:13",
    text: "I can do all things through Christ which strengtheneth me.",
  },
  {
    reference: "2 Timothy 3:15",
    text: "And that from a child thou hast known the holy scriptures, which are able to make thee wise unto salvation through faith which is in Christ Jesus.",
  },
  {
    reference: "1 Timothy 4:12",
    text: "Let no man despise thy youth; but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity.",
  },
  {
    reference: "3 John 1:4",
    text: "I have no greater joy than to hear that my children walk in truth.",
  },
];

const prayerPoints = [
  {
    title: "Good Health",
    description:
      "We pray for children's physical and mental well-being. May they receive proper care, strength and healthy development.",
    icon: Heart,
  },
  {
    title: "Quality Education",
    description:
      "We pray that children will gain knowledge, understanding, wisdom and the ability to use their education for good purposes.",
    icon: GraduationCap,
  },
  {
    title: "Divine Protection",
    description:
      "We pray for protection from danger, harmful influences, abuse, exploitation, accidents and every form of evil. May parents and guardians also remain watchful and responsible.",
    icon: ShieldCheck,
  },
  {
    title: "Obedience and Good Character",
    description:
      "We pray that children will respect their parents, teachers and elders, develop honesty, discipline, kindness and humility, and become responsible citizens.",
    icon: Heart,
  },
  {
    title: "Bright Future",
    description:
      "We pray for guidance in their studies, talents, careers and future decisions. May they discover their abilities and use them wisely.",
    icon: Star,
  },
  {
    title: "Fear of the Lord",
    description:
      "Above all, we pray that children will know the Lord Jesus Christ, love His Word and grow in faith, truth and righteousness.",
    icon: BookOpen,
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="cb-video-grid">
      {videos.map((videoId) => (
        <div className="cb-video-card" key={videoId}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title="Children Blessing Ministry Video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

function ContactSection() {
  return (
    <section className="cb-contact-section">
      <div className="cb-contact-inner">
        <div className="cb-contact-headings">
          <h3>EMERGENCY PAYER HELPLINE NUMBER -</h3>
          <h3>EMERGENCY PAYER HELPLINE CONTACT –</h3>
          <strong>WhatsApp No.</strong>
        </div>

        <div className="cb-contact-list">
          {contacts.map((number) => (
            <div className="cb-contact-item" key={number}>
              <span>{number}</span>

              <div className="cb-contact-actions">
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
      </div>
    </section>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="cb-bible-section">
      <div className="cb-section-heading">
        <span>HOLY BIBLE VERSES – KJV</span>
        <h2>God's Word and Blessings for Children</h2>
      </div>

      <div className="cb-testament-tabs">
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

      <div className="cb-verses-grid">
        {verses.map((verse, index) => (
          <article className="cb-verse-card" key={verse.reference}>
            <span className="cb-verse-number">
              {activeTestament === "old" ? index + 1 : index + 11}
            </span>

            <div>
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ChildrenBlessingPage() {
  return (
    <main className="cb-page">
      <section className="cb-hero">
        <div className="cb-container">
          <span className="cb-hero-label">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h1>
            GOD’S BLESSINGS FOR CHILDREN – HEALTH, EDUCATION, PROTECTION
            AND A BRIGHT FUTURE
          </h1>

          <div className="cb-hero-line" />
        </div>
      </section>

      <section className="cb-intro-section cb-container">
        <p>
          Children are precious gifts entrusted to parents by God. They are
          not only the joy of a family but also the future generation of
          society. Every child deserves love, protection, proper education,
          good health and an opportunity to grow into a responsible and
          God-fearing person.
        </p>

        <p>
          The Bible teaches parents to bring up their children in the ways
          of the Lord. A child's future should not be measured only by
          academic achievements, wealth or worldly success. True success
          includes good character, wisdom, kindness, obedience, faith and a
          heart that honours God.
        </p>

        <p>
          At GOD’S FAMILY, we pray for children of every age and every
          family. We desire to see children grow physically, mentally,
          emotionally and spiritually, surrounded by God's love and the
          guidance of caring parents.
        </p>
      </section>

      <section className="cb-prayer-section cb-container">
        <div className="cb-section-heading">
          <span>GOD’S FAMILY</span>
          <h2>OUR SPECIAL PRAYER FOR CHILDREN</h2>
        </div>

        <div className="cb-prayer-grid">
          {prayerPoints.map((point, index) => {
            const Icon = point.icon;

            return (
              <article className="cb-prayer-card" key={point.title}>
                <div className="cb-prayer-icon">
                  <Icon size={23} />
                </div>

                <div className="cb-prayer-content">
                  <span className="cb-prayer-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* First group: videos left, original page content right */}
      <section className="cb-video-section cb-container">
        <div className="cb-video-layout">
          <VideoGrid videos={videoGroups[0]} />

          <div className="cb-video-copy">
            <p>
              Dear parents, your love, prayers, guidance and personal
              example have a powerful influence on your children's lives.
              Teach them the Word of God, listen to their concerns,
              encourage their talents and correct them with patience and
              love.
            </p>
          </div>
        </div>
      </section>

      {/* Second group: original page content left, videos right */}
      <section className="cb-video-section cb-container">
        <div className="cb-video-layout cb-video-layout-reverse">
          <div className="cb-video-copy">
            <p>
              Let every home become a place where children feel safe,
              respected, encouraged and guided towards the Lord. May the
              next generation become a generation of faith, wisdom,
              compassion and service to God and humanity.
            </p>

            <p>
              <strong>
                GOD’S FAMILY invites parents and families to bring their
                children's prayer requests before the Lord. We would be
                privileged to pray with you for their health, education,
                protection and spiritual growth.
              </strong>
            </p>
          </div>

          <VideoGrid videos={videoGroups[1]} />
        </div>
      </section>

      <ContactSection />

      <BibleVerses />

      <section className="cb-prayer-ending cb-container">
        <div className="cb-section-heading">
          <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
          <h2>OUR HEARTFELT PRAYER FOR CHILDREN</h2>
        </div>

        <div className="cb-prayer-box">
          <p>
            Heavenly Father, our loving God, we bring all children before
            Your holy presence in the precious name of Jesus Christ.
          </p>

          <p>
            Lord, bless every child with good health, strength, wisdom and
            understanding. Protect them from danger, sickness, harmful
            influences and every form of evil. Surround them with loving
            parents, responsible guardians and good teachers.
          </p>

          <p>
            Father, bless their education. Give them intelligence,
            concentration, discipline and a desire to learn. Help them
            discover their talents and use their abilities for good
            purposes.
          </p>

          <p>
            Teach them to respect their parents, obey their teachers,
            honour their elders and show kindness to everyone. Give them
            honest hearts, pure thoughts and good character.
          </p>

          <p>
            Above all, Lord, let every child grow in the knowledge of Your
            Word and develop a deep love for You. May they walk in truth,
            righteousness and the fear of the Lord.
          </p>

          <p>
            Bless their future, guide their decisions and lead them in the
            path You have prepared for them. Strengthen parents with
            wisdom, patience and understanding to raise their children in
            Your ways.
          </p>

          <p className="cb-prayer-final">
            In the mighty and precious name of our Lord Jesus Christ, we
            pray. Amen.
          </p>
        </div>
      </section>
    </main>
  );
}

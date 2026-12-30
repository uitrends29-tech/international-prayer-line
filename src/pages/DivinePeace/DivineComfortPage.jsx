
import { useState } from "react";
import {
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  Cross,
  BookOpen,
  Heart,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import "../../styles/pages/divinePeace/DivineComfortPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  [
    "vxt29gcYCaU",
    "PqFYGDfZYkY",
    "Wptz9845MCw",
    "l4CatH65dZE",
  ],
  [
    "ev2IVTyheLY",
    "59-3iVUSg6c",
    "aWJyGJdkTsE",
    "IVfB1aSvYAY",
  ],
];

const oldTestament = [
  {
    reference: "Deuteronomy 31:6",
    verse:
      "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
  },
  {
    reference: "Psalm 9:9",
    verse:
      "The LORD also will be a refuge for the oppressed, a refuge in times of trouble.",
  },
  {
    reference: "Psalm 23:4",
    verse:
      "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  },
  {
    reference: "Psalm 27:10",
    verse:
      "When my father and my mother forsake me, then the LORD will take me up.",
  },
  {
    reference: "Psalm 34:18",
    verse:
      "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  },
  {
    reference: "Psalm 46:1",
    verse:
      "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 147:3",
    verse:
      "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "Isaiah 40:29",
    verse:
      "He giveth power to the faint; and to them that have no might he increaseth strength.",
  },
  {
    reference: "Isaiah 41:13",
    verse:
      "For I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.",
  },
  {
    reference: "Isaiah 49:13",
    verse:
      "Sing, O heavens; and be joyful, O earth; and break forth into singing, O mountains: for the LORD hath comforted his people, and will have mercy upon his afflicted.",
  },
];

const newTestament = [
  {
    reference: "Matthew 5:4",
    verse:
      "Blessed are they that mourn: for they shall be comforted.",
  },
  {
    reference: "Matthew 11:28",
    verse:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "John 14:18",
    verse:
      "I will not leave you comfortless: I will come to you.",
  },
  {
    reference: "Romans 8:18",
    verse:
      "For I reckon that the sufferings of this present time are not worthy to be compared with the glory which shall be revealed in us.",
  },
  {
    reference: "Romans 15:4",
    verse:
      "For whatsoever things were written aforetime were written for our learning, that we through patience and comfort of the scriptures might have hope.",
  },
  {
    reference: "2 Corinthians 1:3–4",
    verse:
      "Blessed be God, even the Father of our Lord Jesus Christ, the Father of mercies, and the God of all comfort;\nWho comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble, by the comfort wherewith we ourselves are comforted of God.",
  },
  {
    reference: "2 Corinthians 7:6",
    verse:
      "Nevertheless God, that comforteth those that are cast down, comforted us by the coming of Titus;",
  },
  {
    reference: "2 Thessalonians 2:16–17",
    verse:
      "Now our Lord Jesus Christ himself, and God, even our Father, which hath loved us, and hath given us everlasting consolation and good hope through grace,\nComfort your hearts, and stablish you in every good word and work.",
  },
  {
    reference: "Hebrews 13:5",
    verse:
      "Let your conversation be without covetousness; and be content with such things as ye have: for he hath said, I will never leave thee, nor forsake thee.",
  },
  {
    reference: "Revelation 21:4",
    verse:
      "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.",
  },
];

const VideoGrid = ({ videos, label }) => (
  <div className="dc-video-grid" aria-label={label}>
    {videos.map((video, index) => (
      <div className="dc-video-card" key={video}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video}`}
          title={`${label} video ${index + 1}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    ))}
  </div>
);

const ContactPanel = ({ title }) => (
  <section className="dc-contact-panel">
    <div className="dc-contact-heading">
      <span className="dc-contact-icon">
        <HeartHandshake size={21} />
      </span>
      <h3>{title}</h3>
    </div>

    <p className="dc-contact-subtitle">WhatsApp No.</p>

    <div className="dc-contact-list">
      {contacts.map((number) => (
        <div className="dc-contact-item" key={number}>
          <span className="dc-contact-number">{number}</span>

          <div className="dc-contact-actions">
            <a
              className="dc-action dc-call"
              href={`tel:${number}`}
              aria-label={`Call ${number}`}
            >
              <Phone size={15} />
              <span>Call</span>
            </a>

            <a
              className="dc-action dc-whatsapp"
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${number}`}
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const BibleVerses = () => {
  const [activeTab, setActiveTab] = useState("old");
  const verses = activeTab === "old" ? oldTestament : newTestament;

  return (
    <section className="dc-bible-section">
      <div className="dc-section-heading">
        <span className="dc-heading-icon">
          <BookOpen size={23} />
        </span>
        <div>
          <span className="dc-eyebrow">SCRIPTURE FOR ENCOURAGEMENT</span>
          <h2>20 Important Bible Verses About Divine Comfort (KJV)</h2>
        </div>
      </div>

      <div className="dc-bible-tabs" role="tablist">
        <button
          type="button"
          className={activeTab === "old" ? "active" : ""}
          onClick={() => setActiveTab("old")}
          role="tab"
          aria-selected={activeTab === "old"}
        >
          Old Testament – 10 Bible Verses
        </button>

        <button
          type="button"
          className={activeTab === "new" ? "active" : ""}
          onClick={() => setActiveTab("new")}
          role="tab"
          aria-selected={activeTab === "new"}
        >
          New Testament – 10 Bible Verses
        </button>
      </div>

      <div className="dc-verses-grid">
        {verses.map((item, index) => (
          <article className="dc-verse-card" key={item.reference}>
            <div className="dc-verse-number">
              {activeTab === "old" ? index + 1 : index + 11}
            </div>
            <div className="dc-verse-content">
              <h3>{item.reference}</h3>
              <p>“{item.verse}”</p>
            </div>
            <Cross className="dc-verse-cross" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
};

const DivineComfortPrayer = () => (
  <section className="dc-prayer-section">
    <div className="dc-prayer-decoration">
      <Heart size={25} />
    </div>

    <div className="dc-prayer-content">
      <span className="dc-eyebrow">A PRAYER FOR STRENGTH AND HOPE</span>
      <h2>A Prayer for Divine Comfort</h2>

      <div className="dc-prayer-text">
        <p>Heavenly Father,</p>

        <p>
          We thank You because You are the God of all comfort and the Father
          of mercies. We come before You in the precious name of Jesus Christ,
          praying for everyone who is experiencing sorrow, pain, suffering,
          grief and disappointment.
        </p>

        <p>
          Lord, You know the tears that fall in secret and the burdens that
          are difficult to share with others. Please draw near to every
          brokenhearted person. Comfort those who have lost their loved ones,
          strengthen those who are sick, encourage those who are discouraged
          and give hope to those who feel abandoned.
        </p>

        <p>
          Father, hold the hands of those who are passing through difficult
          circumstances. Give them strength for today and hope for tomorrow.
          Surround them with loving people who can listen, understand and
          support them.
        </p>

        <p>
          Lord Jesus, be their refuge in times of trouble. Remind them that
          they are precious in Your sight and that they are never beyond Your
          love. May Your Word become a source of encouragement and Your
          presence a source of comfort.
        </p>

        <p>
          We surrender every pain and burden into Your loving hands. In the
          mighty name of Jesus Christ, we pray. <strong>AMEN.</strong>
        </p>
      </div>
    </div>
  </section>
);

const DivineComfortPage = () => {
  return (
    <main className="dc-page">
      <section className="dc-hero">
        <div className="dc-hero-pattern" />
        <div className="dc-hero-content">
          <span className="dc-hero-label">
            DIVINE PEACE
          </span>

          <h1>DIVINE COMFORT</h1>

          <div className="dc-hero-divider">
            <span />
            <HeartHandshake size={22} />
            <span />
          </div>

          <h2>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>
          <p className="dc-hero-subtitle">
            Receive the Divine Comfort of the Lord
          </p>
        </div>
      </section>

      <section className="dc-intro-section">
        <div className="dc-intro-heading">
          <span className="dc-intro-icon">
            <Heart size={24} />
          </span>
          <h2>Receive the Divine Comfort of the Lord</h2>
        </div>

        <div className="dc-intro-copy">
          <p>
            Every human being experiences moments of pain, sorrow,
            disappointment and suffering. Sometimes troubles arrive
            unexpectedly, and sometimes we face difficult seasons that seem
            to continue for a long time. We may lose someone we love,
            experience rejection, face sickness, endure family problems or
            carry burdens that others cannot see. During such times, our
            hearts need comfort, encouragement and hope.
          </p>

          <p>
            The Lord is the God of all comfort. He sees every tear, understands
            every pain and knows the deepest feelings of our hearts. Even
            when people fail to understand our suffering, God never forgets
            us. His presence can strengthen us when we feel weak, encourage
            us when we feel discouraged and give us hope when the future
            appears uncertain.
          </p>

          <p>
            Divine comfort does not always mean that every painful situation
            will immediately disappear. It means that we are not abandoned
            in our suffering. God walks with us through difficult seasons and
            gives us strength to continue. Through prayer, His Word and the
            loving support of fellow believers, we can receive encouragement
            and learn to face our troubles with faith.
          </p>
        </div>
      </section>

      <section className="dc-video-section">
        <div className="dc-video-layout dc-video-layout-first">
          <div className="dc-video-side">
            <div className="dc-video-heading">
              <PlayCircle size={23} />
              <h2>YouTube Links</h2>
            </div>
            <VideoGrid videos={videoGroups[0]} label="First video group" />
          </div>

          <div className="dc-video-copy">
            <div className="dc-copy-mark">
              <ShieldCheck size={24} />
            </div>

            <p>
              Jesus Christ Himself understands human sorrow and suffering. He
              invites those who are weary and heavy laden to come to Him and
              find rest. Therefore, we should never hesitate to approach Him
              with our tears, questions and burdens.
            </p>

            <p>
              Dear friend, if you are passing through a season of grief, pain,
              loneliness or agony, do not lose hope. Your present suffering
              does not mean that God has forgotten you. Allow His promises to
              strengthen your heart. Seek the support of loving people around
              you, and remember that asking for help during difficult times
              is a courageous step.
            </p>
          </div>
        </div>

        <div className="dc-video-layout dc-video-layout-second">
          <div className="dc-video-copy">
            <div className="dc-copy-mark">
              <HeartHandshake size={24} />
            </div>

            <p>
              At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, we
              desire to pray for those who are suffering and encourage them
              with the comfort of God's Word. May the Lord strengthen you,
              uphold you and fill your heart with hope.
            </p>
          </div>

          <div className="dc-video-side">
            <div className="dc-video-heading">
              <PlayCircle size={23} />
              <h2>YouTube Links</h2>
            </div>
            <VideoGrid videos={videoGroups[1]} label="Second video group" />
          </div>
        </div>
      </section>

      <section className="dc-contact-section">
        <ContactPanel title="EMERGENCY PRAYER CALL NUMBER -" />
        <ContactPanel title="ONLINE PRAYER PHONE NUMBER -" />
      </section>

      <BibleVerses />

      <DivineComfortPrayer />
    </main>
  );
};

export default DivineComfortPage;

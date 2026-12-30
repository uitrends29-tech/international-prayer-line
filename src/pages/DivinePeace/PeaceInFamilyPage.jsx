
import { useState } from "react";
import {
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  BookOpen,
  Heart,
  Cross,
  Home,
} from "lucide-react";
import "../../styles/pages/divinePeace/PeaceInFamilyPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videoGroups = [
  [
    "tVzVUls9QtE",
    "exjkAacd5g0",
    "nrcDH9-vCOQ",
    "yyUIgIcunn0",
  ],
  [
    "bEZNwOhxL-M",
    "uc3O2gfvoak",
    "DvB3rKNLh3w",
    "22ubz0y5Jt8",
  ],
];

const oldTestament = [
  {
    reference: "Genesis 2:24",
    verse:
      "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
  },
  {
    reference: "Deuteronomy 6:6–7",
    verse:
      "And these words, which I command thee this day, shall be in thine heart:\nAnd thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  {
    reference: "Joshua 24:15",
    verse:
      "And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD.",
  },
  {
    reference: "Psalm 34:14",
    verse:
      "Depart from evil, and do good; seek peace, and pursue it.",
  },
  {
    reference: "Psalm 127:1",
    verse:
      "Except the LORD build the house, they labour in vain that build it: except the LORD keep the city, the watchman waketh but in vain.",
  },
  {
    reference: "Psalm 133:1",
    verse:
      "Behold, how good and how pleasant it is for brethren to dwell together in unity!",
  },
  {
    reference: "Proverbs 15:1",
    verse:
      "A soft answer turneth away wrath: but grievous words stir up anger.",
  },
  {
    reference: "Proverbs 17:1",
    verse:
      "Better is a dry morsel, and quietness therewith, than an house full of sacrifices with strife.",
  },
  {
    reference: "Proverbs 24:3–4",
    verse:
      "Through wisdom is an house builded; and by understanding it is established:\nAnd by knowledge shall the chambers be filled with all precious and pleasant riches.",
  },
  {
    reference: "Proverbs 31:26",
    verse:
      "She openeth her mouth with wisdom; and in her tongue is the law of kindness.",
  },
];

const newTestament = [
  {
    reference: "Matthew 5:9",
    verse:
      "Blessed are the peacemakers: for they shall be called the children of God.",
  },
  {
    reference: "Matthew 7:12",
    verse:
      "Therefore all things whatsoever ye would that men should do to you, do ye even so to them: for this is the law and the prophets.",
  },
  {
    reference: "John 13:34",
    verse:
      "A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another.",
  },
  {
    reference: "Romans 12:10",
    verse:
      "Be kindly affectioned one to another with brotherly love; in honour preferring one another;",
  },
  {
    reference: "Romans 12:18",
    verse:
      "If it be possible, as much as lieth in you, live peaceably with all men.",
  },
  {
    reference: "1 Corinthians 13:4–5",
    verse:
      "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,\nDoth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;",
  },
  {
    reference: "Ephesians 4:2–3",
    verse:
      "With all lowliness and meekness, with longsuffering, forbearing one another in love;\nEndeavouring to keep the unity of the Spirit in the bond of peace.",
  },
  {
    reference: "Ephesians 5:25",
    verse:
      "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;",
  },
  {
    reference: "Colossians 3:13–14",
    verse:
      "Forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also do ye.\nAnd above all these things put on charity, which is the bond of perfectness.",
  },
  {
    reference: "Colossians 3:20–21",
    verse:
      "Children, obey your parents in all things: for this is well pleasing unto the Lord.\nFathers, provoke not your children to anger, lest they be discouraged.",
  },
];

function VideoGrid({ videos, label }) {
  return (
    <div className="pif-video-grid" aria-label={label}>
      {videos.map((video, index) => (
        <div className="pif-video-card" key={video}>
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
}

function ContactPanel({ title }) {
  return (
    <section className="pif-contact-panel">
      <div className="pif-contact-heading">
        <span className="pif-contact-icon">
          <HeartHandshake size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <p className="pif-contact-subtitle">WhatsApp No.</p>

      <div className="pif-contact-list">
        {contacts.map((number) => (
          <div className="pif-contact-item" key={number}>
            <span className="pif-contact-number">{number}</span>

            <div className="pif-contact-actions">
              <a
                className="pif-action pif-call"
                href={`tel:${number}`}
                aria-label={`Call ${number}`}
              >
                <Phone size={15} />
                <span>Call</span>
              </a>

              <a
                className="pif-action pif-whatsapp"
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
}

function BibleVerses() {
  const [activeTab, setActiveTab] = useState("old");
  const verses = activeTab === "old" ? oldTestament : newTestament;

  return (
    <section className="pif-bible-section">
      <div className="pif-section-heading">
        <span className="pif-heading-icon">
          <BookOpen size={23} />
        </span>

        <h2>20 Important Bible Verses About Peace in Family (KJV)</h2>
      </div>

      <div className="pif-bible-tabs" role="tablist">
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

      <div className="pif-verses-grid">
        {verses.map((item, index) => (
          <article className="pif-verse-card" key={item.reference}>
            <div className="pif-verse-number">
              {activeTab === "old" ? index + 1 : index + 11}
            </div>

            <div className="pif-verse-content">
              <h3>{item.reference}</h3>
              <p>“{item.verse}”</p>
            </div>

            <Cross className="pif-verse-cross" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
}

function FamilyPrayer() {
  return (
    <section className="pif-prayer-section">
      <div className="pif-prayer-icon">
        <HeartHandshake size={25} />
      </div>

      <div className="pif-prayer-content">
        <h2>A Prayer for Peace in Family</h2>

        <div className="pif-prayer-text">
          <p>Heavenly Father,</p>

          <p>
            We come before Your holy presence in the precious name of our
            Lord Jesus Christ. Thank You for the gift of family and for the
            love, care and relationships You have given us.
          </p>

          <p>
            Lord, we pray for every family that is experiencing
            misunderstanding, arguments, division, financial difficulties,
            emotional pain or broken relationships. Please bring healing
            wherever there is hurt, understanding wherever there is
            confusion, and forgiveness wherever there is bitterness.
          </p>

          <p>
            Father, bless every husband and wife. Help them to love, respect,
            encourage and support one another. Give parents wisdom to raise
            their children according to Your Word. Help children to honour
            and obey their parents. Teach every family member to speak
            kindly, listen patiently and treat one another with love.
          </p>

          <p>
            Lord, protect families from destructive habits, unnecessary
            conflicts and influences that damage relationships. Give wisdom
            to those facing difficult family decisions. Bring comfort to
            families separated by distance and strengthen those who are
            caring for loved ones through difficult seasons.
          </p>

          <p>
            May every home become a place of prayer, kindness, forgiveness
            and mutual respect. Let Your Word guide our family relationships,
            and let the peace of Christ rule in our hearts.
          </p>

          <p>
            We place every family into Your loving hands and ask You to lead
            us in the way of peace.
          </p>

          <p>
            In the mighty and precious name of Jesus Christ, we pray.{" "}
            <strong>AMEN.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function PeaceInFamilyPage() {
  return (
    <main className="pif-page">
      <section className="pif-hero">
        <div className="pif-hero-pattern" />

        <div className="pif-hero-content">
          <span className="pif-hero-label">
           DIVINE PEACE
          </span>

          <h1>PEACE IN FAMILY</h1>

          <div className="pif-hero-divider">
            <span />
            <HeartHandshake size={22} />
            <span />
          </div>

          <h2>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>

          <p className="pif-hero-subtitle">
            Building a Peaceful and Blessed Family Through God
          </p>
        </div>
      </section>

      <section className="pif-intro-section">
        <div className="pif-intro-heading">
          <span className="pif-intro-icon">
            <Home size={24} />
          </span>

          <h2>Building a Peaceful and Blessed Family Through God</h2>
        </div>

        <div className="pif-intro-copy">
          <p>
            A peaceful family is one of the greatest blessings that God can
            give us. A home should be a place where family members experience
            love, respect, understanding, encouragement, forgiveness and
            security. It should be a place where parents care for their
            children, children honour their parents, husbands and wives
            support one another, and every family member feels valued and
            loved.
          </p>

          <p>
            However, many families today face misunderstandings, arguments,
            financial difficulties, relationship problems, lack of
            communication, bitterness and unforgiveness. Sometimes small
            disagreements become serious conflicts because family members
            fail to listen to one another or understand each other's feelings.
            Such situations can affect the emotional and spiritual well-being
            of the entire household.
          </p>

          <p>
            God desires families to live in love, unity and peace. The Bible
            teaches husbands and wives to love and respect one another,
            parents to guide their children with wisdom, and children to
            honour their parents. Every member of the family has a
            responsibility to contribute towards a loving and peaceful home.
          </p>

          <p>
            Family peace does not mean that disagreements will never happen.
            It means learning to resolve differences with patience, humility,
            kindness and forgiveness. Instead of allowing anger to control
            our words and actions, we should seek God's wisdom and communicate
            with love. We should pray together, encourage one another, share
            responsibilities and make time for our family members.
          </p>
        </div>
      </section>

      <section className="pif-video-section">
        <div className="pif-video-layout">
          <div className="pif-video-side">
            <div className="pif-video-heading">
              <PlayCircle size={23} />
              <h2>YouTube Links</h2>
            </div>

            <VideoGrid
              videos={videoGroups[0]}
              label="First video group"
            />
          </div>

          <div className="pif-video-copy">
            <p>
              A family that welcomes God's Word and seeks His guidance can
              grow stronger through difficult circumstances. Prayer can
              bring family members closer to God and encourage them to
              understand one another. When love, forgiveness and mutual
              respect become part of daily family life, the home becomes a
              place of comfort and encouragement.
            </p>

            <p>
              Dear friend, if your family is experiencing conflicts,
              separation, misunderstanding or emotional pain, do not lose
              hope. Begin by praying for your family and taking sincere
              steps towards reconciliation wherever it is safe and
              appropriate. If a family member is experiencing abuse or
              violence, seek safety and appropriate help rather than
              remaining in danger.
            </p>
          </div>
        </div>

        <div className="pif-video-layout pif-video-layout-second">
          <div className="pif-video-copy">
            <p>
              At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
              we are willing to pray for families facing difficulties. Our
              desire is to encourage every household to build its life upon
              the Word of God and experience His love, wisdom and peace.
            </p>

            <p>
              May the Lord bless your family, heal broken relationships,
              strengthen the bond between family members and make your home
              a place of love, faith and peace.
            </p>
          </div>

          <div className="pif-video-side">
            <div className="pif-video-heading">
              <PlayCircle size={23} />
              <h2>YouTube Links</h2>
            </div>

            <VideoGrid
              videos={videoGroups[1]}
              label="Second video group"
            />
          </div>
        </div>
      </section>

      <section className="pif-contact-section">
        <ContactPanel title="ONLINE PRAYER MOBILE NUMBER -" />
        <ContactPanel title="ONLINE PRAYER CONTACT NUMBER -" />
      </section>

      <BibleVerses />

      <FamilyPrayer />
    </main>
  );
}

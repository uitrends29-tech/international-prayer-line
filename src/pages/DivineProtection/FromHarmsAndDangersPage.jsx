
import {
  ShieldCheck,
  BookOpen,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  Cross,
} from "lucide-react";

import "../../styles/pages/divineProtection/FromHarmsAndDangersPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "ftJ0E3rUBtA",
  "SkbfD6BPVjg",
  "Wz_sJwUduqQ",
  "jwUGplkIhRE",
];

const secondVideos = [
  "MTi241niljo",
  "vdS6CsW6RgI",
  "aGXmVK6nB0M",
  "CMs2r8Zo2C0",
];

const oldTestament = [
  {
    reference: "Genesis 28:15",
    verse:
      "And, behold, I am with thee, and will keep thee in all places whither thou goest, and will bring thee again into this land; for I will not leave thee, until I have done that which I have spoken to thee of.",
  },
  {
    reference: "Deuteronomy 31:8",
    verse:
      "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.",
  },
  {
    reference: "2 Samuel 22:3",
    verse:
      "The God of my rock; in him will I trust: he is my shield, and the horn of my salvation, my high tower, and my refuge, my saviour; thou savest me from violence.",
  },
  {
    reference: "Psalm 4:8",
    verse:
      "I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.",
  },
  {
    reference: "Psalm 46:1",
    verse:
      "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 91:9–10",
    verse:
      "Because thou hast made the LORD, which is my refuge, even the most High, thy habitation; There shall no evil befall thee, neither shall any plague come nigh thy dwelling.",
  },
  {
    reference: "Psalm 121:7–8",
    verse:
      "The LORD shall preserve thee from all evil: he shall preserve thy soul. The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.",
  },
  {
    reference: "Proverbs 2:8",
    verse:
      "He keepeth the paths of judgment, and preserveth the way of his saints.",
  },
  {
    reference: "Proverbs 18:10",
    verse:
      "The name of the LORD is a strong tower: the righteous runneth into it, and is safe.",
  },
  {
    reference: "Isaiah 43:2",
    verse:
      "When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee.",
  },
];

const newTestament = [
  {
    reference: "Matthew 6:13",
    verse:
      "And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.",
  },
  {
    reference: "Luke 10:19",
    verse:
      "Behold, I give unto you power to tread on serpents and scorpions, and over all the power of the enemy: and nothing shall by any means hurt you.",
  },
  {
    reference: "John 16:33",
    verse:
      "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
  },
  {
    reference: "Romans 8:28",
    verse:
      "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
  },
  {
    reference: "1 Corinthians 10:13",
    verse:
      "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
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
    reference: "1 Peter 5:7",
    verse:
      "Casting all your care upon him; for he careth for you.",
  },
  {
    reference: "Jude 1:24",
    verse:
      "Now unto him that is able to keep you from falling, and to present you faultless before the presence of his glory with exceeding joy,",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="fhd-video-grid">
      {videos.map((video, index) => (
        <a
          className="fhd-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noopener noreferrer"
          key={video}
          aria-label={`Watch protection video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Protection from harms and dangers video ${index + 1}`}
            loading="lazy"
          />
          <span className="fhd-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactPanel({ title }) {
  return (
    <div className="fhd-contact-card">
      <div className="fhd-contact-heading">
        <span className="fhd-contact-icon">
          <HeartHandshake size={23} />
        </span>
        <h3>{title}</h3>
      </div>

      <p className="fhd-contact-label">WhatsApp No.</p>

      <div className="fhd-contact-list">
        {contacts.map((number) => {
          const cleanNumber = number.replace("+", "");

          return (
            <div className="fhd-contact-number" key={number}>
              <span>{number}</span>

              <div className="fhd-contact-actions">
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
    <div className="fhd-verse-group">
      <h3>{title}</h3>

      <div className="fhd-verses-grid">
        {verses.map((item, index) => (
          <article className="fhd-verse-card" key={item.reference}>
            <span className="fhd-verse-number">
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

export default function FromHarmsAndDangersPage() {
  return (
    <main className="fhd-page">

      {/* HERO */}
      <section className="fhd-hero">
        <div className="container">
          <div className="fhd-hero-content">
            <span className="fhd-eyebrow">
              DIVINE PROTECTION
            </span>

            <h1>
              God's Protection from Harms, Dangers and Unexpected Situations
            </h1>

            <div className="fhd-hero-line" />

            <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="fhd-intro-section">
        <div className="container">
          <div className="fhd-intro-heading">
            <span className="fhd-heading-icon">
              <ShieldCheck size={27} />
            </span>

            <h2>
              God's Protection from Harms, Dangers and Unexpected Situations
            </h2>
          </div>

          <div className="fhd-intro-copy">
            <p>
              Every day, people face different kinds of risks and
              uncertainties. Accidents, road dangers, natural disasters,
              violence, illness, unsafe environments and unexpected
              emergencies can affect individuals and families. We all
              desire to live safely and protect those we love. The Holy
              Bible encourages us to seek the Lord's protection and trust
              Him as our refuge in every situation.
            </p>

            <p>
              God is our loving Heavenly Father. He knows our circumstances,
              understands our fears and cares about our safety. We can pray
              for His protection over our homes, children, parents,
              workplaces, schools, journeys and daily activities. We can
              also ask Him to give us wisdom to recognise danger, make
              careful decisions and avoid unnecessary risks.
            </p>

            <p>
              Divine protection does not mean that believers will never
              experience difficulties, accidents, sickness or suffering.
              The Bible contains many examples of faithful people who
              passed through dangerous and painful circumstances. Yet God
              remained their strength and hope. His presence gives us
              courage, and His promises remind us that we are never outside
              His loving care.
            </p>
          </div>
        </div>
      </section>

      {/* FIRST VIDEO SECTION: VIDEOS LEFT, CONTENT RIGHT */}
      <section className="fhd-video-feature fhd-video-feature-first">
        <div className="container">
          <div className="fhd-feature-layout">
            <div className="fhd-feature-media">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="fhd-feature-content">
              <span className="fhd-feature-icon">
                <ShieldCheck size={27} />
              </span>

              <p>
                We should therefore combine prayer with responsible action.
                Follow road-safety rules, maintain safe homes and workplaces,
                seek medical attention when necessary, obey appropriate
                safety instructions and contact the authorities when
                facing immediate danger. Trusting God should make us wiser
                and more responsible, not careless.
              </p>

              <p>
                Dear friend, if you are worried about your safety or the
                well-being of your family, bring your concerns before the
                Lord. Pray for protection during travel, at work, at school
                and at home. Ask Him to guide your steps and help you
                respond wisely to every situation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND VIDEO SECTION: CONTENT LEFT, VIDEOS RIGHT */}
      <section className="fhd-video-feature fhd-video-feature-second">
        <div className="container">
          <div className="fhd-feature-layout">
            <div className="fhd-feature-content">
              <span className="fhd-feature-icon">
                <HeartHandshake size={27} />
              </span>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we desire to pray for people and families facing danger,
                uncertainty, fear and difficult circumstances. May the
                Lord be your refuge and give you wisdom, courage and peace
                each day.
              </p>
            </div>

            <div className="fhd-feature-media">
              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT PANELS */}
      <section className="fhd-contact-section">
        <div className="container">
          <div className="fhd-section-heading">
            <span className="fhd-heading-icon">
              <Phone size={25} />
            </span>
            <h2>Prayer Support</h2>
          </div>

          <div className="fhd-contact-grid">
            <ContactPanel title="MIRACLE PRAYER -" />
            <ContactPanel title="HEALING AND DELIVERANCE PRAYER -" />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="fhd-bible-section">
        <div className="container">
          <div className="fhd-section-heading">
            <span className="fhd-heading-icon">
              <BookOpen size={26} />
            </span>

            <h2>
              20 Important Bible Verses About Protection from Harms and Dangers (KJV)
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
      <section className="fhd-prayer-section">
        <div className="container">
          <div className="fhd-prayer-card">
            <span className="fhd-prayer-icon">
              <Cross size={30} />
            </span>

            <h2>
              A Prayer for Protection from Harms and Dangers
            </h2>

            <div className="fhd-prayer-copy">
              <p>Heavenly Father,</p>

              <p>
                We come before You in the precious name of Jesus Christ.
                Thank You for Your loving care and for being our refuge
                and strength.
              </p>

              <p>
                Lord, we pray for Your protection over every person and
                family. Watch over our homes, children, parents, workplaces,
                schools and communities. Guide us during our journeys and
                daily activities. Keep us alert to dangers and give us
                wisdom to make safe and responsible decisions.
              </p>

              <p>
                Father, remember those who are living in unsafe places,
                facing threats, experiencing violence or passing through
                emergencies. Please provide a way to safety and lead them
                to trustworthy people and appropriate assistance.
              </p>

              <p>
                Protect those who travel by road, rail, air and sea. Give
                wisdom to drivers, pilots, workers and everyone responsible
                for the safety of others. Guide emergency workers and those
                who care for people in dangerous situations.
              </p>

              <p>
                Lord, we know that life is uncertain, but Your love remains
                faithful. When fear arises, give us courage. When trouble
                comes, be our strength. Help us to trust You and act wisely.
              </p>

              <p>
                May Your presence guide our going out and our coming in.
                In the mighty name of Jesus Christ, we pray.
              </p>

              <strong>AMEN.</strong>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

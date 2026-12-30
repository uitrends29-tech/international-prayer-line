
import {
  ShieldCheck,
  Sun,
  BookOpen,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  Cross,
} from "lucide-react";

import "../../styles/pages/divineProtection/FromPowerOfDarknessPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videosFirst = [
  "ulb0gSmNf0Q",
  "RQCJ8B18-sY",
  "25uz6k8gCcU",
  "vDnG6ShubIU",
];

const videosSecond = [
  "Z35T66-HwtQ",
  "YdZ2q3iBrlI",
  "852iHhi8r-s",
  "oOhD02r8F0Q",
];

const oldTestament = [
  {
    reference: "Exodus 14:14",
    verse:
      "The LORD shall fight for you, and ye shall hold your peace.",
  },
  {
    reference: "Deuteronomy 3:22",
    verse:
      "Ye shall not fear them: for the LORD your God he shall fight for you.",
  },
  {
    reference: "Psalm 18:2",
    verse:
      "The LORD is my rock, and my fortress, and my deliverer; my God, my strength, in whom I will trust; my buckler, and the horn of my salvation, and my high tower.",
  },
  {
    reference: "Psalm 27:1",
    verse:
      "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
  },
  {
    reference: "Psalm 34:7",
    verse:
      "The angel of the LORD encampeth round about them that fear him, and delivereth them.",
  },
  {
    reference: "Psalm 91:2",
    verse:
      "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
  },
  {
    reference: "Psalm 121:7",
    verse:
      "The LORD shall preserve thee from all evil: he shall preserve thy soul.",
  },
  {
    reference: "Isaiah 41:10",
    verse:
      "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Isaiah 54:17",
    verse:
      "No weapon that is formed against thee shall prosper; and every tongue that shall rise against thee in judgment thou shalt condemn. This is the heritage of the servants of the LORD, and their righteousness is of me, saith the LORD.",
  },
  {
    reference: "Nahum 1:7",
    verse:
      "The LORD is good, a strong hold in the day of trouble; and he knoweth them that trust in him.",
  },
];

const newTestament = [
  {
    reference: "Luke 10:19",
    verse:
      "Behold, I give unto you power to tread on serpents and scorpions, and over all the power of the enemy: and nothing shall by any means hurt you.",
  },
  {
    reference: "John 1:5",
    verse:
      "And the light shineth in darkness; and the darkness comprehended it not.",
  },
  {
    reference: "John 8:12",
    verse:
      "Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.",
  },
  {
    reference: "John 10:28",
    verse:
      "And I give unto them eternal life; and they shall never perish, neither shall any man pluck them out of my hand.",
  },
  {
    reference: "Romans 8:37",
    verse:
      "Nay, in all these things we are more than conquerors through him that loved us.",
  },
  {
    reference: "1 Corinthians 15:57",
    verse:
      "But thanks be to God, which giveth us the victory through our Lord Jesus Christ.",
  },
  {
    reference: "Ephesians 6:11",
    verse:
      "Put on the whole armour of God, that ye may be able to stand against the wiles of the devil.",
  },
  {
    reference: "Colossians 1:13",
    verse:
      "Who hath delivered us from the power of darkness, and hath translated us into the kingdom of his dear Son:",
  },
  {
    reference: "James 4:7",
    verse:
      "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
  },
  {
    reference: "1 John 4:4",
    verse:
      "Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="fpd-video-grid">
      {videos.map((video, index) => (
        <a
          className="fpd-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noopener noreferrer"
          key={video}
          aria-label={`Watch protection video ${index + 1} on YouTube`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Protection from the power of darkness video ${index + 1}`}
            loading="lazy"
          />
          <span className="fpd-video-play">
            <PlayCircle size={42} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactPanel({ title }) {
  return (
    <div className="fpd-contact-card">
      <div className="fpd-contact-heading">
        <span className="fpd-contact-icon">
          <HeartHandshake size={23} />
        </span>
        <h3>{title}</h3>
      </div>

      <p className="fpd-contact-label">WhatsApp No.</p>

      <div className="fpd-contact-list">
        {contacts.map((number) => {
          const cleanNumber = number.replace("+", "");

          return (
            <div className="fpd-contact-number" key={number}>
              <span>{number}</span>

              <div className="fpd-contact-actions">
                <a href={`tel:${number}`} aria-label={`Call ${number}`}>
                  <Phone size={16} />
                  <span>Call</span>
                </a>

                <a
                  href={`https://wa.me/${cleanNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${number}`}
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
    <div className="fpd-verse-group">
      <h3>{title}</h3>

      <div className="fpd-verses-grid">
        {verses.map((item, index) => (
          <article className="fpd-verse-card" key={item.reference}>
            <span className="fpd-verse-number">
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

export default function FromPowerOfDarknessPage() {
  return (
    <main className="fpd-page">
      {/* HERO */}
      <section className="fpd-hero">
        <div className="container">
          <div className="fpd-hero-content">
            <span className="fpd-eyebrow">
              DIVINE PROTECTION
            </span>

            <h1>
              Divine Protection Through Jesus Christ from the Power of Darkness
            </h1>

            <div className="fpd-hero-line" />

            <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="fpd-intro-section">
        <div className="container">
          <div className="fpd-intro-heading">
            <span className="fpd-heading-icon">
              <ShieldCheck size={27} />
            </span>
            <h2>Divine Protection Through Jesus Christ from the Power of Darkness</h2>
          </div>

          <div className="fpd-intro-copy">
            <p>
              The Holy Bible teaches us that there is a spiritual struggle
              between the kingdom of God and the powers of darkness. Satan
              seeks to deceive people, lead them away from God's truth,
              encourage sinful behaviour and destroy their faith. But the
              good news of the Gospel is that Jesus Christ has overcome the
              power of darkness through His death and resurrection.
            </p>

            <p>
              Those who believe in Jesus Christ are called to live in His
              light, walk according to His Word and stand firm in faith.
              Divine protection begins with a personal relationship with
              the Lord. It is not based on fear, superstition, special
              objects or human rituals. Our confidence rests in Jesus
              Christ, His finished work on the cross and the truth of the
              Holy Bible.
            </p>

            <p>
              The Bible encourages believers to put on the whole armour of
              God. This spiritual armour includes truth, righteousness,
              the Gospel of peace, faith, salvation and the Word of God.
              Through prayer and dependence on the Holy Spirit, we can
              resist temptation, recognise deception and remain steadfast
              in our Christian faith.
            </p>
          </div>
        </div>
      </section>

      {/* FIRST VIDEO SECTION: VIDEOS LEFT, CONTENT RIGHT */}
      <section className="fpd-video-feature fpd-video-feature-first">
        <div className="container">
          <div className="fpd-feature-layout">
            <div className="fpd-feature-media">
              <VideoGrid videos={videosFirst} />
            </div>

            <div className="fpd-feature-content">
              <span className="fpd-feature-icon">
                <ShieldCheck size={27} />
              </span>

              <p>
                The power of darkness may try to influence people through
                lies, hatred, unforgiveness, addiction, fear, occult
                practices and other forms of sin. Therefore, we must guard
                our hearts, renew our minds through Scripture and avoid
                anything that draws us away from God. We should also treat
                others with love and compassion rather than accusing people
                of being controlled by evil spirits.
              </p>

              <p>
                Dear friend, if you are experiencing spiritual fear,
                confusion or oppression, remember that Jesus Christ invites
                you to come to Him. Do not live under the control of fear.
                Pray, read the Bible, seek support from mature Christian
                leaders and remain connected with a loving Christian
                community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND VIDEO SECTION: CONTENT LEFT, VIDEOS RIGHT */}
      <section className="fpd-video-feature fpd-video-feature-second">
        <div className="container">
          <div className="fpd-feature-layout">
            <div className="fpd-feature-content">
              <span className="fpd-feature-icon">
                <HeartHandshake size={27} />
              </span>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we desire to pray for those who are seeking spiritual
                strength, freedom from fear and protection through Jesus
                Christ. Our prayer is that every believer will grow in
                faith, stand firm in God's truth and walk in the light
                of Christ.
              </p>
            </div>

            <div className="fpd-feature-media">
              <VideoGrid videos={videosSecond} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section className="fpd-contact-section">
        <div className="container">
          <div className="fpd-section-heading">
            <span className="fpd-heading-icon">
              <Phone size={25} />
            </span>
            <h2>Prayer Support</h2>
          </div>

          <div className="fpd-contact-grid">
            <ContactPanel title="PRAYER HELPLINE NUMBER -" />
            <ContactPanel title="MIRACLE PRAYER SUPPORT -" />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="fpd-bible-section">
        <div className="container">
          <div className="fpd-section-heading">
            <span className="fpd-heading-icon">
              <BookOpen size={26} />
            </span>
            <h2>
              20 Important Bible Verses About Protection from the Power of Darkness (KJV)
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
      <section className="fpd-prayer-section">
        <div className="container">
          <div className="fpd-prayer-card">
            <span className="fpd-prayer-icon">
              <Cross size={30} />
            </span>

            <h2>A Prayer for Protection from the Power of Darkness</h2>

            <div className="fpd-prayer-copy">
              <p>Heavenly Father,</p>

              <p>
                We come before You in the mighty name of Jesus Christ,
                thanking You for the victory that Jesus has won through
                His death and resurrection.
              </p>

              <p>
                Lord, protect our hearts and minds from deception,
                temptation, fear and every influence that leads us away
                from Your truth. Help us to recognise what is right and
                wrong and give us strength to reject every sinful practice.
              </p>

              <p>
                Father, strengthen those who are struggling with spiritual
                fear, harmful habits, addiction, unforgiveness and
                discouragement. Lead them towards freedom through Jesus
                Christ, Your Word and the guidance of the Holy Spirit.
              </p>

              <p>
                Clothe us with the whole armour of God. Help us to stand
                firm in truth, righteousness, faith and prayer. Protect
                our families and guide us to live in holiness, love and
                obedience.
              </p>

              <p>
                Lord Jesus, be our light in darkness, our strength in
                weakness and our refuge in every difficult season. May
                our lives reflect Your love and truth. In the mighty and
                victorious name of Jesus Christ, we pray.
              </p>

              <strong>AMEN.</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

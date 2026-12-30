
import { useState } from "react";
import {
  HeartPulse,
  Brain,
  Cross,
  HeartHandshake,
  BookOpen,
  ShieldCheck,
  Phone,
  MessageCircle,
  PlayCircle,
  Sparkles,
  HandHeart,
} from "lucide-react";

import "../../styles/pages/healing/CompleteDivineHealingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "SY8sR2Y7kuI",
  "t1vqVQXMDrw",
  "2ItAp_nxGdw",
  "vdqiesMTpxI",
];

const secondVideos = [
  "EY18LsIYcg0",
  "N-2Xg9zqJN8",
  "vsv8QZLoE6M",
  "JtJhhkmn4Io",
];

const bibleVerses = [
  {
    reference: "Exodus 15:26",
    text: "And said, If thou wilt diligently hearken to the voice of the LORD thy God, and wilt do that which is right in his sight, and wilt give ear to his commandments, and keep all his statutes, I will put none of these diseases upon thee, which I have brought upon the Egyptians: for I am the LORD that healeth thee.",
  },
  {
    reference: "Exodus 23:25",
    text: "And ye shall serve the LORD your God, and he shall bless thy bread, and thy water; and I will take sickness away from the midst of thee.",
  },
  {
    reference: "Deuteronomy 7:15",
    text: "And the LORD will take away from thee all sickness, and will put none of the evil diseases of Egypt, which thou knowest, upon thee; but will lay them upon all them that hate thee.",
  },
  {
    reference: "Psalm 30:2",
    text: "O LORD my God, I cried unto thee, and thou hast healed me.",
  },
  {
    reference: "Psalm 34:18",
    text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  },
  {
    reference: "Psalm 41:3",
    text: "The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.",
  },
  {
    reference: "Psalm 103:2-3",
    text: "Bless the LORD, O my soul, and forget not all his benefits:\nWho forgiveth all thine iniquities; who healeth all thy diseases;",
  },
  {
    reference: "Psalm 107:20",
    text: "He sent his word, and healed them, and delivered them from their destructions.",
  },
  {
    reference: "Psalm 147:3",
    text: "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "Proverbs 4:20-22",
    text: "My son, attend to my words; incline thine ear unto my sayings.\nLet them not depart from thine eyes; keep them in the midst of thine heart.\nFor they are life unto those that find them, and health to all their flesh.",
  },
  {
    reference: "Isaiah 40:29",
    text: "He giveth power to the faint; and to them that have no might he increaseth strength.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Isaiah 53:5",
    text: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.",
  },
  {
    reference: "Jeremiah 17:14",
    text: "Heal me, O LORD, and I shall be healed; save me, and I shall be saved: for thou art my praise.",
  },
  {
    reference: "Jeremiah 30:17",
    text: "For I will restore health unto thee, and I will heal thee of thy wounds, saith the LORD; because they called thee an Outcast, saying, This is Zion, whom no man seeketh after.",
  },
  {
    reference: "Matthew 8:16-17",
    text: "When the even was come, they brought unto him many that were possessed with devils: and he cast out the spirits with his word, and healed all that were sick:\nThat it might be fulfilled which was spoken by Esaias the prophet, saying, Himself took our infirmities, and bare our sicknesses.",
  },
  {
    reference: "Matthew 9:35",
    text: "And Jesus went about all the cities and villages, teaching in their synagogues, and preaching the gospel of the kingdom, and healing every sickness and every disease among the people.",
  },
  {
    reference: "Mark 9:23",
    text: "Jesus said unto him, If thou canst believe, all things are possible to him that believeth.",
  },
  {
    reference: "James 5:14-15",
    text: "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord:\nAnd the prayer of faith shall save the sick, and the Lord shall raise him up; and if he have committed sins, they shall be forgiven him.",
  },
  {
    reference: "1 Peter 2:24",
    text: "Who his own self bare our sins in his own body on the tree, that we, being dead to sins, should live unto righteousness: by whose stripes ye were healed.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="complete-video-grid">
      {videos.map((video, index) => (
        <a
          className="complete-video-card"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch complete divine healing video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Complete divine healing video ${index + 1}`}
            loading="lazy"
          />
          <span className="complete-video-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="complete-contact-grid">
      {contacts.map((number) => {
        const phone = number.replace(/\s/g, "");

        return (
          <div className="complete-contact-card" key={phone}>
            <span>{number}</span>

            <div className="complete-contact-actions">
              <a href={`tel:${phone}`} aria-label={`Call ${number}`}>
                <Phone size={16} />
                Call
              </a>

              <a
                href={`https://wa.me/${phone.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function CompleteDivineHealingPage() {
  const [showAllVerses, setShowAllVerses] = useState(false);

  return (
    <main className="complete-healing-page">

      {/* HERO */}
      <section className="complete-hero">
        <div className="complete-hero-decoration complete-decoration-one" />
        <div className="complete-hero-decoration complete-decoration-two" />

        <div className="complete-container complete-hero-content">
          <span className="complete-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h1>THE LORD ALMIGHTY IS OUR HEALER!</h1>

          <div className="complete-hero-divider" />

          <HeartPulse size={48} />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="complete-section">
        <div className="complete-container">
          <div className="complete-intro-layout">

            <div className="complete-intro-art">
              <div className="complete-intro-icon">
                <HeartPulse size={58} />
              </div>
              <h2>COMPLETE DIVINE HEALING</h2>
              <span>GOD’S FAMILY</span>
            </div>

            <div className="complete-intro-content">
              <p>
                The Almighty GOD is the Creator of Heaven and Earth, the
                Giver of Life, the Source of All Power, and the Great
                Physician who is able to heal, restore, renew and transform
                human lives. Nothing is impossible with GOD. His mercy is
                infinite, His love is everlasting, and His power is beyond
                human understanding.
              </p>

              <p>
                Divine Healing is the gracious work of the Almighty GOD
                through which He brings healing, restoration, comfort,
                strength and renewal into human lives. GOD cares not only
                for our physical bodies but also for our minds, hearts and
                souls. Therefore, we believe in seeking His divine
                intervention for complete healing – MENTAL HEALING,
                PHYSICAL HEALING AND SPIRITUAL HEALING.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* THREE HEALING AREAS */}
      <section className="complete-healing-areas">
        <div className="complete-container">

          <div className="complete-area-card">
            <div className="complete-area-icon">
              <Brain size={32} />
            </div>

            <div className="complete-area-content">
              <h2>MENTAL HEALING – HEALING OF THE MIND AND HEART</h2>

              <p>
                Many people silently suffer from mental and emotional pain,
                depression, anxiety, fear, loneliness, rejection,
                discouragement, hopelessness, unbearable stress and painful
                memories. Some carry deep wounds because of family
                problems, broken relationships, financial difficulties,
                unexpected tragedies and difficult circumstances.
              </p>

              <p>
                The Almighty GOD knows every hidden tear, every unspoken
                sorrow and every burden carried within the heart. He is
                able to comfort the broken-hearted, calm troubled minds,
                remove fear, restore hope, renew our strength and fill our
                hearts with His divine peace. Come to the LORD in prayer
                and experience His loving comfort, heavenly peace and
                strength.
              </p>
            </div>
          </div>

          <div className="complete-area-card">
            <div className="complete-area-icon">
              <HeartPulse size={32} />
            </div>

            <div className="complete-area-content">
              <h2>PHYSICAL HEALING – HEALING OF THE BODY</h2>

              <p>
                Millions of people suffer from different kinds of
                sicknesses, diseases, physical weaknesses, chronic
                illnesses, disabilities and painful medical conditions.
                Some are hospitalised, bedridden or struggling with serious
                health challenges. Many families are passing through
                difficult situations because of the sickness of their
                beloved ones.
              </p>

              <p>
                We believe that the LORD ALMIGHTY has infinite power to
                heal every kind of sickness and disease according to His
                divine will and wisdom. Throughout the Holy Bible, we read
                about the miraculous healing power of GOD and the healing
                ministry of our LORD JESUS CHRIST.
              </p>

              <p>
                We invite every sick and suffering person to come before
                the Almighty GOD with faith, humility and prayer. Let us
                seek His divine mercy, healing, strength and restoration
                through earnest prayer and fasting prayer.
              </p>
            </div>
          </div>

          <div className="complete-area-card">
            <div className="complete-area-icon">
              <Cross size={32} />
            </div>

            <div className="complete-area-content">
              <h2>SPIRITUAL HEALING – RESTORATION OF THE SOUL AND SPIRIT</h2>

              <p>
                True and complete healing is not limited to the physical
                body and human mind. Our souls and spirits also need divine
                healing and restoration. Sin, guilt, spiritual darkness,
                fear, bitterness, hatred, unforgiveness and separation from
                GOD can deeply affect human lives.
              </p>

              <p>
                The LORD JESUS CHRIST came into this world to seek and save
                the lost, forgive sins, deliver people from spiritual
                darkness and give eternal life. Through repentance, faith
                in JESUS CHRIST and the transforming power of the HOLY
                SPIRIT, we can receive forgiveness, spiritual renewal,
                freedom, reconciliation with GOD and the hope of eternal
                life.
              </p>

              <p>
                Let the Almighty GOD heal your broken spirit, restore your
                relationship with Him and lead you towards His everlasting
                Kingdom.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PRAYER AND FASTING */}
      <section className="complete-prayer-invitation">
        <div className="complete-container">

          <div className="complete-section-heading">
            <span className="complete-eyebrow">GOD’S FAMILY</span>
            <h2>SEEK COMPLETE HEALING THROUGH PRAYER AND FASTING PRAYER</h2>
            <div className="complete-heading-line" />
          </div>

          <div className="complete-invitation-content">
            <p>
              <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>{" "}
              warmly invites all people and families suffering from
              sickness, mental agony, emotional pain, spiritual struggles
              and difficult circumstances to contact us for prayer and
              spiritual support.
            </p>

            <p>
              We earnestly pray for people through individual prayer,
              family prayer, online prayer meetings and special fasting
              prayers, seeking the infinite grace, mercy and miraculous
              power of the LORD ALMIGHTY.
            </p>

            <p>
              Whatever your circumstances may be, you are not forgotten,
              you are not alone, and your tears are precious in the sight
              of GOD. Bring your prayer requests, share your burdens and
              allow us to stand with you in faith before the Almighty GOD.
            </p>
          </div>

          <div className="complete-healing-statement">
            <HeartHandshake size={35} />

            <h3>
              WE PRAY FOR MENTAL HEALING, PHYSICAL HEALING AND SPIRITUAL
              HEALING – COMPLETE HEALING THROUGH THE INFINITE GRACE AND
              POWER OF THE LORD ALMIGHTY!
            </h3>
          </div>

          <p className="complete-contact-invitation">
            Contact INTERNATIONAL PRAYER LINE – GOD’S FAMILY today. Your
            prayer request is precious to us. We are here to pray with you,
            encourage you and lead you towards the everlasting love, mercy,
            peace and salvation of our LORD JESUS CHRIST.
          </p>

          <div className="complete-bible-promise">
            <BookOpen size={28} />
            <p>
              JESUS CHRIST IS THE SAME YESTERDAY, AND TO DAY, AND FOR EVER.
              (HEBREWS 13:8)
            </p>
          </div>

          <p className="complete-medical-note">
            Note: We encourage everyone to seek appropriate medical and
            mental-health care alongside prayer. Prayer support is not a
            substitute for professional treatment.
          </p>

        </div>
      </section>

      {/* VIDEOS */}
      <section className="complete-video-section">
        <div className="complete-container">

          <div className="complete-section-heading">
            <span className="complete-eyebrow">INTERNATIONAL PRAYER LINE</span>
            <h2>COMPLETE DIVINE HEALING</h2>
            <div className="complete-heading-line" />
          </div>

          <div className="complete-video-row">
            <div className="complete-video-side">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="complete-video-content">
              <h3>MENTAL HEALING – HEALING OF THE MIND AND HEART</h3>

              <p>
                The Almighty GOD knows every hidden tear, every unspoken
                sorrow and every burden carried within the heart. He is
                able to comfort the broken-hearted, calm troubled minds,
                remove fear, restore hope, renew our strength and fill our
                hearts with His divine peace. Come to the LORD in prayer
                and experience His loving comfort, heavenly peace and
                strength.
              </p>

              <h3>PHYSICAL HEALING – HEALING OF THE BODY</h3>

              <p>
                We believe that the LORD ALMIGHTY has infinite power to
                heal every kind of sickness and disease according to His
                divine will and wisdom. Throughout the Holy Bible, we read
                about the miraculous healing power of GOD and the healing
                ministry of our LORD JESUS CHRIST.
              </p>
            </div>
          </div>

          <div className="complete-video-row complete-video-row-reverse">
            <div className="complete-video-content">
              <h3>SPIRITUAL HEALING – RESTORATION OF THE SOUL AND SPIRIT</h3>

              <p>
                Through repentance, faith in JESUS CHRIST and the
                transforming power of the HOLY SPIRIT, we can receive
                forgiveness, spiritual renewal, freedom, reconciliation
                with GOD and the hope of eternal life.
              </p>

              <h3>SEEK COMPLETE HEALING THROUGH PRAYER AND FASTING PRAYER</h3>

              <p>
                We earnestly pray for people through individual prayer,
                family prayer, online prayer meetings and special fasting
                prayers, seeking the infinite grace, mercy and miraculous
                power of the LORD ALMIGHTY.
              </p>
            </div>

            <div className="complete-video-side">
              <VideoGrid videos={secondVideos} />
            </div>
          </div>

        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="complete-verses-section">
        <div className="complete-container">

          <div className="complete-section-heading">
            <span className="complete-eyebrow">KING JAMES VERSION (KJV)</span>
            <h2>
              20 HOLY BIBLE VERSES REGARDING DIVINE HEALING, MIRACLES AND
              COMPLETE RESTORATION
            </h2>
            <div className="complete-heading-line" />
          </div>

          <div className="complete-verses-grid">
            {bibleVerses
              .slice(0, showAllVerses ? 20 : 10)
              .map((verse, index) => (
                <article
                  className="complete-verse-card"
                  key={verse.reference}
                >
                  <span className="complete-verse-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{verse.reference}</h3>

                  <p>{verse.text}</p>
                </article>
              ))}
          </div>

          <div className="complete-verses-toggle">
            <button
              type="button"
              onClick={() => setShowAllVerses((previous) => !previous)}
            >
              <BookOpen size={18} />
              {showAllVerses
                ? "Show First 10 Verses"
                : "View All 20 Bible Verses"}
            </button>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="complete-contact-section">
        <div className="complete-container">

          <div className="complete-section-heading">
            <span className="complete-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
            <h2>CONTACT INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>
            <div className="complete-heading-line" />
          </div>

          <div className="complete-contact-headings">
            <h3>SEND YOUR PRAYER REQUEST -</h3>
            <h3>SEND YOUR ONLINE PRAYER REQUEST -</h3>
          </div>

          <p className="complete-whatsapp-label">WhatsApp No.</p>

          <ContactNumbers />

        </div>
      </section>

    </main>
  );
}

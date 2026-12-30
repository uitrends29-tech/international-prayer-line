
import {
  Baby,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Users,
  Shield,
  Cross,
  BookOpen,
  HandHeart,
  MessageCircle,
  Phone,
  Heart,
  Send,
  Church,
  Star,
} from "lucide-react";

import "../../styles/pages/founder/LetterFromFounderPage.css";

const blessingCategories = [
  {
    number: "01",
    title: "BABY BLESSING",
    icon: Baby,
    items: ["Gift of Child", "Children Blessing"],
  },
  {
    number: "02",
    title: "HEALING",
    icon: HeartPulse,
    items: ["Physical Healing", "Mental Healing", "Spiritual Healing"],
  },
  {
    number: "03",
    title: "DELIVERANCE",
    icon: ShieldCheck,
    items: [
      "Deliverance from Sins",
      "Deliverance from Witchcraft",
      "Deliverance from Bondages of the Devil",
    ],
  },
  {
    number: "04",
    title: "ANOINTING",
    icon: Sparkles,
    items: [
      "Baptism of the Holy Spirit",
      "Receive Anointing",
      "Gifts of the Holy Spirit",
      "Guidance of the Holy Spirit",
    ],
  },
  {
    number: "05",
    title: "DIVINE PEACE",
    icon: Heart,
    items: [
      "Divine Peace",
      "Peace of Mind",
      "Divine Comfort",
      "Peace in Family",
    ],
  },
  {
    number: "06",
    title: "FAMILY BLESSINGS",
    icon: Users,
    items: [
      "Husband and Wife",
      "Blessings – Parents",
      "Brothers and Sisters",
      "Job and Business",
      "Bright Future and Life Partner",
    ],
  },
  {
    number: "07",
    title: "DIVINE PROTECTION",
    icon: Shield,
    items: [
      "From Power of Darkness",
      "From Harms and Dangers",
      "From Enemies",
    ],
  },
  {
    number: "08",
    title: "SALVATION",
    icon: Cross,
    items: ["For Salvation", "For Spiritual Growth", "Faith Till End"],
  },
];

const ministrySections = [
  {
    title: "BABY BLESSING",
    text: "For those praying for the gift of a child and seeking God's blessings upon their children.",
  },
  {
    title: "HEALING",
    text: "For physical healing, mental well-being and spiritual restoration.",
  },
  {
    title: "DELIVERANCE",
    text: "For freedom from sins, the influence of witchcraft and the bondages of the devil.",
  },
  {
    title: "ANOINTING",
    text: "For the baptism, anointing, gifts and guidance of the Holy Spirit.",
  },
  {
    title: "DIVINE PEACE",
    text: "For peace in your heart, comfort in difficult times and harmony in your family.",
  },
  {
    title: "FAMILY BLESSINGS",
    text: "For blessings upon husbands and wives, parents, brothers and sisters, jobs, businesses, careers and life partners.",
  },
  {
    title: "DIVINE PROTECTION",
    text: "For God's protection from the power of darkness, dangers and enemies.",
  },
  {
    title: "SALVATION",
    text: "For forgiveness of sins, spiritual growth and steadfast faith until the end.",
  },
];

const bibleVerses = [
  {
    number: "01",
    reference: "Jeremiah 33:3",
    title: "Call Upon God",
    verse:
      "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    number: "02",
    reference: "Matthew 7:7",
    title: "Ask, Seek and Knock",
    verse:
      "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:",
  },
  {
    number: "03",
    reference: "Philippians 4:6–7",
    title: "Peace Through Prayer",
    verse:
      "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\n\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    number: "04",
    reference: "James 5:16",
    title: "The Power of Prayer",
    verse:
      "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    number: "05",
    reference: "Isaiah 40:31",
    title: "Renewed Strength",
    verse:
      "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
  },
  {
    number: "06",
    reference: "Psalm 91:2",
    title: "God Our Refuge",
    verse:
      "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
  },
  {
    number: "07",
    reference: "Matthew 18:20",
    title: "United in Christ",
    verse:
      "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    number: "08",
    reference: "1 Thessalonians 5:17",
    title: "Pray Without Ceasing",
    verse: "Pray without ceasing.",
  },
  {
    number: "09",
    reference: "Galatians 6:9",
    title: "Do Not Grow Weary",
    verse:
      "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
  },
  {
    number: "10",
    reference: "Numbers 6:24–26",
    title: "God's Blessing",
    verse:
      "The LORD bless thee, and keep thee:\n\nThe LORD make his face shine upon thee, and be gracious unto thee:\n\nThe LORD lift up his countenance upon thee, and give thee peace.",
  },
];

const prayerContacts = [
  {
    display: "+918754054789",
    tel: "+918754054789",
    whatsapp: "918754054789",
  },
  {
    display: "+919677486631",
    tel: "+919677486631",
    whatsapp: "919677486631",
  },
  {
    display: "+918124013328",
    tel: "+918124013328",
    whatsapp: "918124013328",
  },
  {
    display: "+918754685724",
    tel: "+918754685724",
    whatsapp: "918754685724",
  },
];

function ContactCard({ title }) {
  return (
    <div className="lff-contact-card">
      <div className="lff-contact-heading">
        <span className="lff-contact-icon">
          <MessageCircle size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <p className="lff-whatsapp-label">WhatsApp No.</p>

      <div className="lff-contact-list">
        {prayerContacts.map((contact) => (
          <div className="lff-contact-item" key={contact.tel}>
            <a href={`tel:${contact.tel}`} className="lff-contact-number">
              <Phone size={15} />
              {contact.display}
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="lff-whatsapp-link"
              aria-label={`WhatsApp ${contact.display}`}
            >
              <MessageCircle size={16} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LetterFromFounderPage() {
  return (
    <main className="lff-page">
      {/* HERO */}
      <section className="lff-hero">
        <div className="lff-hero-decoration lff-hero-decoration-one" />
        <div className="lff-hero-decoration lff-hero-decoration-two" />

        <div className="lff-container lff-hero-content">
          <span className="lff-eyebrow">
            <Church size={17} />
            GOD'S FAMILY – THE UNIVERSAL FAMILY
          </span>

          <h1>LETTER FROM THE FOUNDER</h1>

          <div className="lff-hero-line" />

          <p>
            INVITATION AND REQUEST TO ALL WEBSITE VIEWERS
          </p>

          <a href="#founders-letter" className="lff-hero-button">
            Read The Founder’s Letter
            <Send size={17} />
          </a>
        </div>
      </section>

      <div className="lff-container">
        {/* INVITATION AND BLESSINGS */}
        <section className="lff-section lff-blessings-section">
          <div className="lff-section-heading">
            <span className="lff-section-kicker">PRAYER AND FASTING</span>
            <h2>
              INVITATION AND REQUEST TO ALL WEBSITE VIEWERS -
            </h2>
            <p className="lff-main-invitation">
              IF YOU WANT TO RECEIVE ALL THE BLESSINGS (GIVEN BELLOW)
              FROM THE ALMIGHTY GOD THROUGH PRAYER AND FASTING OF
              INTERNATIONAL PRAYER LINE – GOD’S FAMILY INDIA THEN
              CONNECT WITH US.
            </p>
          </div>

          <div className="lff-blessing-grid">
            {blessingCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article className="lff-blessing-card" key={category.number}>
                  <div className="lff-blessing-top">
                    <span className="lff-blessing-number">
                      {category.number}
                    </span>
                    <span className="lff-blessing-icon">
                      <Icon size={24} />
                    </span>
                  </div>

                  <h3>{category.title}</h3>

                  <ul>
                    {category.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* FOUNDER'S LETTER */}
        <section id="founders-letter" className="lff-section lff-letter-section">
          <div className="lff-section-heading">
            <span className="lff-section-kicker">A PERSONAL MESSAGE</span>
            <h2>A HEARTFELT INVITATION AND REQUEST TO ALL WEBSITE VIEWERS</h2>
          </div>

          <article className="lff-letter-paper">
            <div className="lff-letter-top">
              <span className="lff-letter-mark">
                <HeartHandshake size={25} />
              </span>
              <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
            </div>

            <h3>Dear Beloved Brothers and Sisters in Christ,</h3>

            <p>
              Greetings to you in the precious and mighty name of our Lord
              and Saviour Jesus Christ!
            </p>

            <p>
              With great love, joy and a humble heart, I warmly welcome you
              to <strong>GOD’S FAMILY – INTERNATIONAL PRAYER LINE</strong>.
              We are grateful to God for bringing you to our ministry
              website. We believe that your visit is an opportunity for you
              to receive spiritual encouragement, biblical guidance and
              prayer support through the grace and love of our Lord Jesus
              Christ.
            </p>

            <p>
              Dear brothers and sisters, whatever your present situation
              may be, please remember that God knows your heart, understands
              your struggles and cares deeply about your life and family.
              Perhaps you are longing for the blessing of a child, suffering
              from physical sickness, struggling with emotional pain, facing
              spiritual difficulties, experiencing problems in your family,
              or searching for peace, protection and direction in your life.
              Whatever your need may be, you are not alone. You can come
              before God in faith and seek His mercy, wisdom, comfort and
              strength.
            </p>

            <p>
              Through this website, we have provided different spiritual
              sections to encourage and support you in your Christian
              journey:
            </p>

            <div className="lff-ministry-list">
              {ministrySections.map((section) => (
                <div className="lff-ministry-item" key={section.title}>
                  <span className="lff-ministry-bullet">
                    <Star size={14} />
                  </span>
                  <p>
                    <strong>{section.title}:</strong> {section.text}
                  </p>
                </div>
              ))}
            </div>

            {/* HUMBLE REQUEST */}
            <div className="lff-letter-subheading">
              <span className="lff-subheading-icon">
                <HandHeart size={22} />
              </span>
              <h3>OUR HUMBLE REQUEST TO YOU</h3>
            </div>

            <p>
              Dear beloved viewers, we sincerely request you not to visit
              our website only once and then forget about it. Instead,
              kindly remain regularly connected with{" "}
              <strong>GOD’S FAMILY</strong> and make prayer an important
              part of your daily life.
            </p>

            <p>
              We warmly invite you to participate in our regular prayer
              meetings and fasting prayer meetings through our ministry.
              Whenever you are burdened with problems, sickness, family
              difficulties, spiritual struggles or other challenges, kindly
              contact us and share your prayer requests. Our ministry will
              prayerfully stand with you and intercede before God according
              to His Word and will.
            </p>

            <p>
              We encourage you to develop a regular habit of prayer,
              fasting, Bible reading and fellowship with God. As you
              continue seeking the Lord with a sincere heart, may He
              strengthen your faith, guide your decisions, comfort you in
              your troubles and help you grow spiritually.
            </p>

            <p>
              We also humbly request you to share this website with your
              family members, relatives, friends, neighbours and everyone
              who needs prayer and spiritual encouragement. Your simple act
              of sharing may become a blessing and an encouragement to
              someone who is going through a difficult season of life.
            </p>

            <p>
              Please remember that our ministry does not promise that every
              problem will disappear immediately or that every prayer will
              be answered in the way we expect. We believe that God hears
              sincere prayers, and we encourage everyone to trust His
              perfect wisdom and timing. Along with prayer, please seek
              appropriate medical, professional or practical assistance
              whenever necessary.
            </p>

            {/* MOTTO */}
            <div className="lff-motto">
              <span className="lff-section-kicker">OUR MOTTO</span>
              <p>
                WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE AND
                FAMILIES OF THE WORLD.
              </p>
            </div>

            <p>
              May the love of God fill your heart, the peace of Christ rule
              in your family, the Holy Spirit guide your steps, and the
              grace of our Lord Jesus Christ strengthen you every day.
            </p>

            <p>
              We sincerely look forward to welcoming you as a regular
              member of our worldwide prayer family. May GOD’S FAMILY
              become a source of prayer, encouragement, spiritual growth
              and Christian fellowship in your life.
            </p>

            <p className="lff-letter-regards">
              With Christian love, humble prayers and best wishes,
            </p>

            <div className="lff-founder-signature">
              <div className="lff-signature-icon">
                <Cross size={27} />
              </div>
              <div>
                <h3>Pastor P. R. Pani</h3>
                <p>Founder Cum President</p>
                <strong>INTERNATIONAL PRAYER LINE - GOD'S FAMILY INDIA</strong>
                <span>Vellore, Tamil Nadu, India.</span>
              </div>
            </div>
          </article>
        </section>

        {/* CONTACT */}
        <section className="lff-contact-section">
          <div className="lff-contact-banner">
            <span className="lff-contact-banner-icon">
              <HeartHandshake size={30} />
            </span>
            <div>
              <h2>WE ARE HERE TO PRAY WITH YOU.</h2>
              <p>
                MAY GOD BLESS YOU AND YOUR ENTIRE FAMILY!
              </p>
            </div>
          </div>

          <div className="lff-contact-grid">
            <ContactCard title="ONLINE PRAYER CONTACT -" />
            <ContactCard title="ONLINE PRAYER CONTACT -" />
          </div>
        </section>

        {/* BIBLE VERSES */}
        <section className="lff-section lff-verses-section">
          <div className="lff-section-heading">
            <span className="lff-section-kicker">GOD'S WORD</span>
            <h2>10 Suitable Bible Verses (KJV)</h2>
            <p>
              The following ten Bible verses support the invitation and
              encourage viewers to remain steadfast in prayer, faith,
              fellowship and trust in God.
            </p>
          </div>

          <div className="lff-verses-grid">
            {bibleVerses.map((item) => (
              <article className="lff-verse-card" key={item.number}>
                <div className="lff-verse-card-top">
                  <span className="lff-verse-number">{item.number}</span>
                  <BookOpen size={21} />
                </div>
                <h3>
                  {item.reference} – {item.title}
                </h3>
                <blockquote>{item.verse}</blockquote>
              </article>
            ))}
          </div>
        </section>

        {/* FINAL WORD */}
        <section className="lff-final-word">
          <div className="lff-final-icon">
            <Heart size={29} />
          </div>

          <span className="lff-section-kicker">A FINAL WORD OF LOVE</span>

          <p>
            Dear viewers, do not lose hope. Keep praying, keep trusting,
            keep reading God's Word and keep walking with Jesus Christ.
            Let us remain united in prayer and faith, encouraging one
            another and bringing more people into the loving presence of
            God.
          </p>

          <h2>
            May the Lord Jesus Christ bless you, heal your brokenness,
            strengthen your faith, guide your family and fill your life
            with His divine peace. Amen!
          </h2>

          <div className="lff-final-signature">
            <span>Founder Cum President</span>
            <strong>Pastor P. R. Pani</strong>
            <p>INTERNATIONAL PRAYER LINE – GOD’S FAMILY INDIA</p>
          </div>
        </section>
      </div>
    </main>
  );
}

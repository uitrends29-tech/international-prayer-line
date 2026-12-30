import {
  BookOpen,
  Cross,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Footprints,
  HandHeart,
  Church,
  ArrowRight,
  Quote,
} from "lucide-react";

import "../../styles/pages/founder/FoundersTestimonyPage.css";

const contacts = [
  { number: "+91 87540 54789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+91 96774 86631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+91 81240 13328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+91 87546 85724", tel: "+918754685724", whatsapp: "918754685724" },
];

const scriptureCards = [
  {
    reference: "Psalm 34:17–18 (KJV)",
    text: "“The righteous cry, and the LORD heareth, and delivereth them out of all their troubles. The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.”",
  },
  {
    reference: "Psalm 103:2–3 (KJV)",
    text: "“Bless the LORD, O my soul, and forget not all his benefits: Who forgiveth all thine iniquities; who healeth all thy diseases;”",
  },
  {
    reference: "2 Corinthians 5:17 (KJV)",
    text: "“Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.”",
  },
  {
    reference: "Matthew 9:36 (KJV)",
    text: "“But when he saw the multitudes, he was moved with compassion on them, because they fainted, and were scattered abroad, as sheep having no shepherd.”",
  },
  {
    reference: "Isaiah 61:1 (KJV)",
    text: "“The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;”",
  },
];

function TestimonyHeading({ eyebrow, title }) {
  return (
    <div className="ft-heading">
      {eyebrow && <span>{eyebrow}</span>}
      <h2>{title}</h2>
      <i />
    </div>
  );
}

function ScriptureCard({ reference, text, number }) {
  return (
    <article className="ft-scripture-card">
      <div className="ft-scripture-top">
        <span className="ft-scripture-number">
          {String(number).padStart(2, "0")}
        </span>
        <BookOpen size={21} />
      </div>
      <h3>{reference}</h3>
      <blockquote>{text}</blockquote>
    </article>
  );
}

function PrayerContactCard({ title }) {
  return (
    <article className="ft-contact-card">
      <div className="ft-contact-heading">
        <span>
          <HeartHandshake size={23} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>WhatsApp No</p>
        </div>
      </div>

      <div className="ft-contact-list">
        {contacts.map((contact) => (
          <div className="ft-contact-row" key={contact.tel}>
            <strong>{contact.number}</strong>
            <div>
              <a
                href={`tel:${contact.tel}`}
                aria-label={`Call ${contact.number}`}
              >
                <Phone size={15} />
                <span>Call</span>
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${contact.number}`}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function FoundersTestimonyPage() {
  return (
    <main className="ft-page">
      {/* HERO */}
      <section className="ft-hero">
        <div className="ft-hero-circle ft-hero-circle-one" />
        <div className="ft-hero-circle ft-hero-circle-two" />

        <div className="ft-container ft-hero-content">
          <div className="ft-hero-icon">
            <Cross size={31} />
          </div>
          <span className="ft-hero-label">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>
          <h1>MY TESTIMONY AND THE CALLING OF GOD</h1>
          <p>A Testimony of God’s Grace, Healing, and Calling</p>
          <div className="ft-hero-divider">
            <span />
            <Heart size={17} />
            <span />
          </div>
          <div className="ft-hero-quote">
            <Quote size={18} />
            <span>A LIFE TRANSFORMED BY THE GRACE OF GOD</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="ft-section">
        <div className="ft-container">
          <div className="ft-intro-card">
            <div className="ft-intro-side">
              <div className="ft-intro-symbol">
                <Heart size={32} />
              </div>
              <span>MY PERSONAL TESTIMONY</span>
              <strong>PRANAYA RANJAN PANI</strong>
              <i />
              <p>Servant of the Living God</p>
            </div>
            <div className="ft-intro-content">
              <span className="ft-small-label">A JOURNEY OF FAITH</span>
              <h2>A Testimony of God’s Grace, Healing, and Calling</h2>
              <p>
                My name is Pranaya Ranjan Pani, son of Pran Ranjan Pani. I was
                born into a well-known Christian family. For many years, my
                parents have been faithfully involved in evangelistic ministry
                among tribal communities. From childhood, I was interested in
                the activities of the church. I attended church and was
                surrounded by Christian faith, but for a long time I had not
                truly surrendered my own heart to the Lord Jesus Christ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONY */}
      <section className="ft-section ft-soft-section">
        <div className="ft-container">
          <TestimonyHeading
            eyebrow="MY JOURNEY"
            title="A PERSONAL JOURNEY OF FAITH AND TRANSFORMATION"
          />

          <div className="ft-story">
            <article className="ft-story-item">
              <div className="ft-story-marker">
                <BookOpen size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">MY EARLY LIFE</span>
                <p>
                  I mistakenly believed that because I had been born into a
                  Christian family, and because my parents and grandparents had
                  dedicated their lives to God’s Kingdom, I was already saved. I
                  did not understand that salvation is not inherited through
                  family background; each person must personally repent, believe
                  in the Lord Jesus Christ, and receive Him as Saviour.
                  Outwardly, I was a Christian, but inwardly I was living
                  without a personal relationship with Him. My life was moving
                  forward in spiritual darkness, and I did not realise how
                  desperately I needed the saving grace of Jesus.
                </p>
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <ShieldCheck size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">A LIFE-CHANGING TRAGEDY</span>
                <p>
                  Then, an unexpected and life-changing tragedy took place. I
                  was involved in a serious motorcycle accident in which my hip
                  joint was badly injured, sprained, and dislocated. I could not
                  walk and remained confined to bed for about a year. During
                  that same period, I also suffered from malaria, jaundice,
                  typhoid, and sickle-cell thalassemia. My parents spent a great
                  deal of money and took me to different medical facilities for
                  treatment. Many servants of God also visited and prayed for
                  me. Yet my condition did not improve. Instead, my suffering
                  increased, my strength gradually failed, and I became
                  completely bedridden. My life seemed to be hanging by a
                  thread.
                </p>
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <HeartHandshake size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">
                  MY PARENTS' MIDNIGHT PRAYER
                </span>
                <p>
                  My parents had done everything they could within their
                  financial means. One night, during their midnight prayer, I
                  heard them pour out their hearts before the Lord. They told
                  Him that they had tried everything they could, and that
                  nothing more was left in their hands. They placed my life
                  completely in His hands, asking Him to heal me if it was His
                  will, or otherwise to receive me according to His perfect
                  will. They could no longer bear to see me suffering day after
                  day.
                </p>
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <Cross size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">
                  SURRENDERING MY LIFE TO THE LORD
                </span>
                <p>
                  Those words pierced my heart. I realised how deeply my parents
                  were suffering because of my condition. I was overwhelmed with
                  sorrow, and that night became a turning point in my life. I
                  began to see not only my physical helplessness but also my
                  spiritual need. With a broken and repentant heart, I
                  surrendered myself at the feet of the Lord. I confessed my
                  sins, turned away from my former way of life, and spent the
                  night praying and seeking His mercy.
                </p>
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <BookOpen size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">CRYING OUT TO THE LORD</span>
                <p>
                  In that moment of anguish, I cried out to the Lord with the
                  words of Scripture. I asked Him to have mercy on me, forgive
                  my sins, and bring healing to my broken life. I no longer
                  wanted to depend on my family background or on my own
                  understanding. I needed the Lord Himself. I held on to His
                  promises and pleaded with Him to remember me according to His
                  unfailing love.
                </p>
                <ScriptureCard {...scriptureCards[0]} number={1} />
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <Sparkles size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">
                  A PRAYER FOR FORGIVENESS AND HEALING
                </span>
                <p>
                  I also remembered the promise that the Lord is able to forgive
                  and heal. I asked Him to cleanse me, renew my heart, and give
                  me a new beginning. My prayer was no longer simply a request
                  for physical recovery; it was a cry for forgiveness,
                  salvation, and a transformed life.
                </p>
                <ScriptureCard {...scriptureCards[1]} number={2} />
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <Star size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">
                  THE NIGHT GOD HEARD MY PRAYER
                </span>
                <p>
                  As I continued praying, I surrendered the outcome of my life
                  to God. I told Him that I wanted His will to be fulfilled in
                  me. I asked Him to spare my parents and family from further
                  sorrow and, above all, to make my life pleasing to Him. I
                  called upon Him with all the faith and strength I had left.
                </p>
                <p>
                  And the Lord heard my prayer. At that moment, I experienced
                  what I can only describe as the mighty power of God coming
                  upon me. I felt a sensation like lightning surrounding my
                  body. Suddenly, I rose from my bed and fell to the ground.
                  After a few minutes, I became aware of extraordinary strength
                  and energy in my body. I began to walk around my room. The
                  pain, sickness, and weakness that had held me captive were
                  gone. I give all the glory to the Lord Jesus Christ for the
                  remarkable healing I experienced that night.
                </p>
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <Heart size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">A NEW LIFE IN CHRIST</span>
                <p>
                  That night was more than a moment of physical recovery; it was
                  the beginning of a new life in Christ. I personally received
                  the Lord Jesus Christ as my Saviour and committed my life to
                  Him. I understood that I was not saved because of my family’s
                  faith or Christian heritage, but by the grace of God through
                  personal faith in Jesus Christ.
                </p>
                <ScriptureCard {...scriptureCards[2]} number={3} />
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <HandHeart size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">
                  THE CALLING TO SERVE OTHERS
                </span>
                <p>
                  Some time later, the Lord began to place a special burden on
                  my heart for people who were poor, visually impaired,
                  helpless, sick, and suffering in different ways. I had a dream
                  in which I saw a group of people walking along a road. Among
                  them were people who were blind, physically challenged,
                  affected by leprosy, paralysis, cancer, and other illnesses.
                  They seemed lost and uncertain about where they were going.
                  When I asked them where they were headed, they replied that
                  they did not know; they were longing for love, care, and
                  divine comfort.
                </p>
                <p>
                  Then I heard a clear and powerful voice calling me by name and
                  urging me to lead and guide those people, pray for them, and
                  share God’s love and compassion with them. The message deeply
                  moved me. I awoke and prayed, asking the Lord to help me
                  understand the dream. As I continued seeking Him, I felt a
                  strong conviction in my heart that I should devote my life to
                  serving people who are helpless, needy, and burdened by
                  suffering.
                </p>
                <ScriptureCard {...scriptureCards[3]} number={4} />
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <HeartHandshake size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">A COMMITMENT TO SERVE</span>
                <p>
                  I made a commitment before God that, for as long as He gives
                  me life and strength, I will share the love, care, and
                  compassion of the Lord Jesus Christ with those who are
                  suffering physically, mentally, and spiritually. I resolved to
                  serve the poor, the needy, and the destitute, and to help them
                  experience the comfort and hope found in Christ. From that
                  time onward, I began serving in ministry alongside my parents,
                  seeking to follow the direction of the Lord.
                </p>
              </div>
            </article>

            <article className="ft-story-item">
              <div className="ft-story-marker">
                <Church size={20} />
              </div>
              <div className="ft-story-content">
                <span className="ft-story-label">MY MINISTRY JOURNEY</span>
                <p>
                  In 2002, I joined a ministry organisation with the desire to
                  serve visually impaired people in our country. Later, in 2010,
                  after prayer and what I understood to be the guidance of the
                  Holy Spirit, I resigned from that organisation and moved to
                  Vellore, Tamil Nadu. Since then, I have continued to serve the
                  Lord by reaching out to sick and broken-hearted people and
                  families, visiting different parts of India and sharing the
                  love, prayer, and compassion of Jesus Christ.
                </p>
                <ScriptureCard {...scriptureCards[4]} number={5} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="ft-section">
        <div className="ft-container">
          <div className="ft-reflection-card">
            <div className="ft-reflection-icon">
              <Sparkles size={31} />
            </div>
            <span className="ft-small-label">LOOKING BACK WITH GRATITUDE</span>
            <h2>ALL THE GLORY BELONGS TO THE LORD JESUS CHRIST</h2>
            <p>
              When I look back on my life, I see the mercy of God at every
              turning point. He met me in my weakness, heard my cry, brought me
              to repentance, and gave me a new beginning. He also placed within
              me a burden to reach people who are hurting and in need of His
              love. I know that every opportunity to serve is a privilege and
              that all the glory belongs to the Lord Jesus Christ.
            </p>
            <div className="ft-reflection-divider" />
            <p>
              My prayer is that my testimony will encourage anyone who is facing
              sickness, sorrow, spiritual emptiness, or difficult circumstances.
              Do not place your confidence in religious background alone. Come
              to the Lord Jesus Christ personally, seek Him with a sincere
              heart, and trust in His grace. Whatever your situation may be, may
              you find in Him forgiveness, hope, comfort, and strength.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section className="ft-contact-section">
        <div className="ft-container">
          <TestimonyHeading
            eyebrow="WE ARE HERE TO PRAY WITH YOU"
            title="ONLINE PRAYER CONTACT"
          />
          <div className="ft-contact-grid">
            <PrayerContactCard title="ONLINE PRAYER CONTACT NUMBER" />
            <PrayerContactCard title="ONLINE PRAYER MOBILE NUMBER" />
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="ft-section ft-signature-section">
        <div className="ft-container">
          <div className="ft-signature-card">
            <div className="ft-signature-image">
              <img src="/images/founder.jpg" alt="Pranaya Ranjan Pani" />
            </div>

            <div className="ft-signature-content">
              <div className="ft-signature-icon">
                <Cross size={29} />
              </div>

              <p>With prayers and kind regards,</p>
              <h2>Pranaya Ranjan Pani</h2>
              <span>Servant of the Living God</span>

              <div className="ft-signature-line" />

              <strong>GOD’S FAMILY – THE UNIVERSAL FAMILY</strong>
              <small>Serving God by Serving His People.</small>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ft-final-cta">
        <div className="ft-container">
          <div className="ft-final-icon">
            <HeartHandshake size={31} />
          </div>
          <h2>NEED PRAYER OR ENCOURAGEMENT?</h2>
          <p>We welcome you to reach out to us for prayer.</p>
          <a href="/prayer-request">
            REQUEST PRAYER <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}

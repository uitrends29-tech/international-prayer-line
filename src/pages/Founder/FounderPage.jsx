
import {
  BookOpen,
  Cross,
  Globe2,
  Heart,
  HeartHandshake,
  HandHeart,
  ShieldCheck,
  Church,
  Users,
  Star,
  Crown,
  MessageCircle,
  Phone,
  ArrowRight,
  Sparkles,
  Sprout,
  Target,
  Quote,
  Send,
} from "lucide-react";

import "../../styles/pages/founder/FounderPage.css";

const contacts = [
  {
    number: "+91 87540 54789",
    tel: "+918754054789",
    whatsapp: "918754054789",
  },
  {
    number: "+91 96774 86631",
    tel: "+919677486631",
    whatsapp: "919677486631",
  },
  {
    number: "+91 81240 13328",
    tel: "+918124013328",
    whatsapp: "918124013328",
  },
  {
    number: "+91 87546 85724",
    tel: "+918754685724",
    whatsapp: "918754685724",
  },
];

const visionPrinciples = [
  "The entire world belongs to Almighty God because He is the Creator of Heaven and Earth and everything in them.",
  "Every human being is created by God and is precious in His sight.",
  "All people deserve love, respect, dignity, kindness and compassion, without discrimination.",
  "Every individual and family should have the opportunity to hear the Gospel of Jesus Christ and experience God's love, forgiveness and salvation.",
  "Those who receive Jesus Christ by faith are given the privilege of becoming children of God.",
  "Through faith in Jesus Christ, believers become members of God's spiritual family, united as brothers and sisters in Christ.",
  "The Church of Jesus Christ is called to live as one spiritual family, demonstrating God's love, holiness, righteousness and unity to the world.",
];

const headTruths = [
  "Almighty God is the Creator of Heaven, Earth, mankind and the entire Universe.",
  "He is the Sustainer and Ruler of all creation.",
  "He is the Beginning and the End, the Alpha and the Omega.",
  "He is the source of life, wisdom, knowledge, understanding, strength and every good gift.",
  "He watches over His creation and knows the needs, struggles and circumstances of every individual.",
  "He is the God of Love, Mercy, Grace, Justice, Holiness and Righteousness.",
  "He is our Heavenly Father, and through Jesus Christ, those who believe in Him receive the privilege of becoming His children.",
  "He alone is worthy to receive all glory, honour, majesty, praise and worship.",
  "He is faithful to His promises and never abandons those who put their trust in Him.",
];

const careTruths = [
  "God loves His creation and desires the well-being of humanity.",
  "He gives life and breath to every human being.",
  "He provides the resources of the Earth that sustain human life.",
  "He gives wisdom, knowledge, understanding and abilities.",
  "He comforts the broken-hearted and strengthens those who are weak.",
  "He hears the prayers of those who call upon Him.",
  "He guides His children through His Word and the Holy Spirit.",
  "He provides strength and grace during difficult circumstances.",
  "He forgives those who repent and come to Him through Jesus Christ.",
  "He offers eternal life through faith in His Son, Jesus Christ.",
  "He protects, sustains and strengthens His people according to His divine wisdom and purpose.",
];

const expectations = [
  {
    title: "WE SHOULD KNOW AND WORSHIP THE TRUE GOD ALONE.",
    text: "We must recognize Almighty God as our Creator and worship Him alone. Our lives should be centred upon Him, and we should not allow anything to take His place in our hearts.",
  },
  {
    title: "WE SHOULD BELIEVE IN JESUS CHRIST.",
    text: "God desires that everyone should hear the Gospel, repent of sin, believe in Jesus Christ and receive the salvation He offers through His grace.",
  },
  {
    title: "WE SHOULD LIVE A HOLY AND RIGHTEOUS LIFE.",
    text: "God calls His people to be holy because He is holy. Our thoughts, words, actions and conduct should reflect His holiness and righteousness.",
  },
  {
    title: "WE SHOULD HAVE THE LOVE OF GOD IN OUR HEARTS.",
    text: "Love is one of the greatest commandments given by our Lord Jesus Christ. We must love God wholeheartedly and love our neighbours as ourselves.",
  },
  {
    title: "WE SHOULD LIVE A GODLY LIFE.",
    text: "Our daily lives should reflect the following spiritual and moral values:",
    values: [
      "Love and Compassion.",
      "Mercy and Forgiveness.",
      "Peace and Joy.",
      "Kindness and Goodness.",
      "Gentleness and Humility.",
      "Meekness and Patience.",
      "Faithfulness and Selflessness.",
      "Honesty and Integrity.",
      "Holiness and Righteousness.",
      "Respect and Consideration for Others.",
      "Obedience and Faithfulness to God.",
    ],
  },
  {
    title: "WE SHOULD LOVE AND CARE FOR ONE ANOTHER.",
    text: "God wants every individual and family to love one another, pray for one another, forgive one another, respect one another and help those who are suffering. We should never discriminate against anyone on the basis of caste, creed, colour, language, nationality, social status or financial condition.",
  },
  {
    title: "WE SHOULD SERVE HUMANITY WITH LOVE AND COMPASSION.",
    text: "God desires that we should not merely speak about love but demonstrate it through our actions. We must care for the poor, feed the hungry, comfort the grieving, visit the sick, encourage the discouraged, support the needy and stand beside those who are helpless.",
  },
  {
    title: "WE SHOULD LIVE IN PEACE AND UNITY.",
    text: "God desires that families, communities and nations should live in peace, harmony, forgiveness and mutual understanding. We must become peacemakers and instruments of God's love in this world.",
  },
  {
    title: "WE SHOULD BE FAITHFUL STEWARDS OF GOD'S CREATION.",
    text: "God has entrusted humanity with responsibility for His creation. Therefore, we should care for the environment, respect life and use the resources He has given us wisely and responsibly.",
  },
  {
    title: "WE SHOULD SERVE GOD FAITHFULLY.",
    text: "Our lives should bring glory to Almighty God. Whatever gifts, talents, abilities, resources and opportunities we have received should be used for His glory and for the good of others.",
  },
];

const ministryObjectives = [
  "To proclaim the Gospel of Jesus Christ to people throughout the world.",
  "To encourage individuals and families to know God and grow in faith.",
  "To establish and strengthen a worldwide ministry of prayer and intercession.",
  "To pray for the sick, suffering, broken-hearted and helpless.",
  "To provide spiritual encouragement, Biblical counselling and prayer support.",
  "To reach out to the poor, blind, physically challenged, leprosy-affected people, widows, orphans and destitute families.",
  "To extend love, care, compassion and practical assistance to those in need.",
  "To encourage family unity, peace, forgiveness and reconciliation.",
  "To conduct evangelism, Bible teaching, discipleship and baptism programmes.",
  "To support church planting and the spiritual growth of believers.",
  "To encourage people to live in holiness, righteousness, faithfulness and obedience to God.",
  "To bring hope and encouragement to people who are experiencing difficult situations in life.",
];

const coreValues = [
  ["FAITH IN ALMIGHTY GOD", "Trusting God and depending upon His grace and guidance."],
  ["LOVE", "Demonstrating the unconditional love of God through our thoughts, words and actions."],
  ["HOLINESS", "Living a life separated from sin and dedicated to God."],
  ["RIGHTEOUSNESS", "Following God's Word and practising what is right in His sight."],
  ["TRUTH", "Speaking and living according to Biblical truth."],
  ["PRAYER", "Maintaining a life of sincere, persistent and faithful prayer."],
  ["COMPASSION", "Feeling the pain of others and reaching out to those who are suffering."],
  ["MERCY", "Showing kindness, forgiveness and understanding towards others."],
  ["HUMILITY", "Serving others with a humble and sincere heart."],
  ["UNITY", "Living together in love, peace and mutual respect."],
  ["SERVICE", "Using our time, gifts, talents and resources to help others."],
  ["FAITHFULNESS", "Remaining faithful to God and the responsibilities entrusted to us."],
  ["INTEGRITY", "Maintaining honesty, transparency and accountability in all our activities."],
  ["FORGIVENESS", "Forgiving others as God has forgiven us through Christ."],
  ["EVANGELISM", "Sharing the Gospel and the message of salvation through Jesus Christ."],
  ["DISCIPLESHIP", "Encouraging believers to grow spiritually and follow the teachings of Jesus Christ."],
  ["HOPE", "Encouraging those who are discouraged and reminding them of God's unfailing love."],
  ["LOVE FOR HUMANITY", "Respecting every human being as someone created in the image of God."],
];

const biblicalFoundation = [
  {
    title: "GENESIS 1:27 – HUMANITY CREATED IN GOD'S IMAGE",
    text: "God created mankind in His own image. Every human being has God-given dignity and value.",
  },
  {
    title: "ACTS 17:24–28 – GOD IS THE CREATOR AND SUSTAINER OF ALL",
    text: "The God who made the world and everything in it is Lord of Heaven and Earth. He gives life, breath and all things to humanity.",
  },
  {
    title: "1 PETER 2:9 – A CHOSEN PEOPLE AND A HOLY NATION",
    text: "Believers in Christ are described as a chosen people, a royal priesthood, a holy nation and God's special possession, called to proclaim His excellencies.",
  },
  {
    title: "DEUTERONOMY 7:6 – A HOLY PEOPLE BELONGING TO GOD",
    text: "God called Israel to be a holy people, His treasured possession among the nations. This passage teaches the importance of belonging to God and living in holiness.",
  },
  {
    title: "1 TIMOTHY 3:15 – THE HOUSEHOLD OF GOD",
    text: "The Church is described as the household of God, the Church of the living God, the pillar and ground of the truth.",
  },
  {
    title: "EPHESIANS 2:19–22 – MEMBERS OF GOD'S HOUSEHOLD",
    text: "Through Jesus Christ, believers are no longer strangers and foreigners but fellow citizens with God's people and members of His household. They are being built together into a dwelling place for God through the Spirit.",
  },
  {
    title: "COLOSSIANS 1:13–18 – JESUS CHRIST, THE HEAD OF THE CHURCH",
    text: "God has delivered believers from the power of darkness and brought them into the Kingdom of His beloved Son. Jesus Christ is the image of the invisible God, and He is the Head of the Body, the Church.",
  },
  {
    title: "JOHN 1:12 – THE PRIVILEGE OF BECOMING CHILDREN OF GOD",
    text: "Those who receive Jesus Christ and believe in His name are given the right to become children of God.",
  },
  {
    title: "EPHESIANS 2:8–10 – SALVATION THROUGH GRACE",
    text: "Salvation is God's gift of grace, received through faith, not something earned through human works. Believers are created in Christ Jesus for good works.",
  },
  {
    title: "MATTHEW 22:37–39 – LOVE GOD AND LOVE YOUR NEIGHBOUR",
    text: "Jesus teaches that we must love the Lord our God with all our heart, soul and mind, and love our neighbour as ourselves.",
  },
  {
    title: "1 PETER 1:15–16 – BE HOLY IN ALL YOUR CONDUCT",
    text: "God calls His people to be holy in every aspect of their lives because He is holy.",
  },
  {
    title: "1 JOHN 4:7–11 – GOD IS LOVE",
    text: "The Bible teaches that love comes from God. Those who love demonstrate that they know God, because God is love.",
  },
  {
    title: "GALATIANS 5:22–23 – THE FRUIT OF THE HOLY SPIRIT",
    text: "Love, joy, peace, longsuffering, kindness, goodness, faithfulness, gentleness and self-control are the fruit of the Holy Spirit.",
  },
  {
    title: "MICAH 6:8 – WALK HUMBLY WITH GOD",
    text: "God requires His people to practise justice, love mercy and walk humbly with Him.",
  },
  {
    title: "1 JOHN 3:18 – LOVE IN DEED AND IN TRUTH",
    text: "We must not love merely in words or speech, but through our actions and in truth.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="founder-section-heading">
      {eyebrow && <span className="founder-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="founder-heading-line" />
    </div>
  );
}

function ContactCard({ title }) {
  return (
    <div className="founder-contact-card">
      <div className="founder-contact-icon">
        <HeartHandshake size={25} />
      </div>
      <h3>{title}</h3>
      <p>WhatsApp No</p>
      <div className="founder-contact-list">
        {contacts.map((contact) => (
          <div className="founder-contact-row" key={contact.tel}>
            <span>{contact.number}</span>
            <div className="founder-contact-actions">
              <a href={`tel:${contact.tel}`} aria-label={`Call ${contact.number}`}>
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
    </div>
  );
}

function ContactSection({ firstTitle, secondTitle }) {
  return (
    <section className="founder-contact-section">
      <div className="founder-container">
        <div className="founder-contact-grid">
          <ContactCard title={firstTitle} />
          <ContactCard title={secondTitle} />
        </div>
      </div>
    </section>
  );
}

function NumberedList({ items }) {
  return (
    <div className="founder-numbered-list">
      {items.map((item, index) => (
        <div className="founder-numbered-item" key={item}>
          <span className="founder-number">{String(index + 1).padStart(2, "0")}</span>
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
}

function FounderPage() {
  return (
    <main className="founder-page">
      {/* HERO */}
      <section className="founder-hero">
        <div className="founder-hero-decoration founder-hero-decoration-one" />
        <div className="founder-hero-decoration founder-hero-decoration-two" />
        <div className="founder-container founder-hero-content">
          <div className="founder-hero-icon">
            <Cross size={30} />
          </div>
          <span className="founder-hero-label">GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
          <h1>FOUNDER</h1>
          <p>CORE VALUES OF GOD’S FAMILY – The Universal Family</p>
          <div className="founder-hero-divider">
            <span />
            <Heart size={17} />
            <span />
          </div>
          <div className="founder-hero-motto">
            SERVING GOD BY SERVING HIS PEOPLE.
          </div>
        </div>
      </section>

      {/* FROM THE DESK */}
      <section className="founder-section founder-desk-section">
        <div className="founder-container">
          <SectionHeading
            eyebrow="A MESSAGE FROM OUR FOUNDER"
            title="FROM THE DESK OF THE FOUNDER"
          />

          <div className="founder-desk-card">
            <div className="founder-desk-side">
              <div className="founder-desk-symbol">
                <Quote size={38} />
              </div>
              <span>GOD’S FAMILY</span>
              <strong>THE UNIVERSAL FAMILY</strong>
              <div className="founder-desk-side-line" />
              <p>Serving God by Serving His People.</p>
            </div>

            <div className="founder-desk-content">
              <h3>Respected and Beloved Children of God, Brothers and Sisters in Christ, and People of the World,</h3>
              <p>
                Greetings to you all in the Wonderful and Glorious Name of Almighty God, the Creator of Heaven and Earth and everything that exists in the entire Universe.
              </p>
              <p>
                With great love, humility and a deep burden in my heart, I wish to share with you the divine vision, Biblical foundation, spiritual principles and core values of GOD’S FAMILY – The Universal Family.
              </p>
              <p>
                This is not merely a message about an organization or a ministry. It is a message about God's love, His divine purpose for humanity, the importance of living together in peace and unity, and our responsibility to love, care for and serve one another.
              </p>
              <p>
                My earnest desire is that every individual and every family throughout the world may understand the greatness of Almighty God, experience His love and grace through our Lord Jesus Christ, and live a life of Holiness, Righteousness, Love, Peace, Care and Compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES INTRO */}
      <section className="founder-section founder-core-intro">
        <div className="founder-container">
          <SectionHeading
            eyebrow="OUR SPIRITUAL FOUNDATION"
            title="THE CORE VALUES OF GOD’S FAMILY"
            description="The spiritual vision, Biblical foundation and values that guide our ministry."
          />
        </div>
      </section>

      {/* 1. WHAT IS GOD'S FAMILY */}
      <section className="founder-section founder-soft-section">
        <div className="founder-container">
          <div className="founder-content-layout">
            <div className="founder-feature-panel">
              <Globe2 size={35} />
              <span>01</span>
              <h3>THE UNIVERSAL FAMILY</h3>
              <p>One world created by Almighty God.</p>
            </div>
            <div className="founder-content">
              <h2>1. WHAT IS GOD’S FAMILY?</h2>
              <p>
                GOD’S FAMILY – The Universal Family is a spiritual vision founded upon the Biblical truth that Almighty God is the Creator, Sustainer and Sovereign Lord of the entire Universe and that all human beings are created by Him.
              </p>
              <p>
                The world is God's creation, and humanity belongs to Him. Every individual, irrespective of nationality, caste, creed, colour, language, culture or social background, has been created in the image of God and possesses God-given dignity and worth.
              </p>
              <h3>Our vision of GOD’S FAMILY is based on the following Biblical principles:</h3>
              <ul className="founder-check-list">
                {visionPrinciples.map((item) => (
                  <li key={item}><span><Heart size={15} /></span>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="founder-highlight-banner">
            <Sparkles size={23} />
            <p>
              OUR VISION IS TO SEE THE WHOLE WORLD UNITED IN THE LOVE OF GOD, WITH EVERY INDIVIDUAL AND FAMILY LIVING IN PEACE, HARMONY, HOLINESS AND BROTHERHOOD.
            </p>
          </div>
        </div>
      </section>

      <ContactSection
        firstTitle="LOVE AND COMPASSION CONTACT NUMBER"
        secondTitle="MOBILE NUMBER FOR CHARITY"
      />

      {/* 2. HEAD OF GOD'S FAMILY */}
      <section className="founder-section">
        <div className="founder-container">
          <div className="founder-content-layout founder-reverse-layout">
            <div className="founder-feature-panel founder-navy-panel">
              <Crown size={35} />
              <span>02</span>
              <h3>ALMIGHTY GOD</h3>
              <p>Creator, Sovereign Lord and Supreme Authority.</p>
            </div>
            <div className="founder-content">
              <h2>2. WHO IS THE HEAD OF GOD’S FAMILY?</h2>
              <div className="founder-emphasis">
                ALMIGHTY GOD IS THE CREATOR, SOVEREIGN LORD AND SUPREME AUTHORITY OVER THE ENTIRE UNIVERSE.
              </div>
              <p>
                He alone is eternal, almighty, all-knowing and worthy of all worship, honour, praise and glory.
              </p>
              <h3>The Holy Bible reveals the following truths about Almighty God:</h3>
              <ul className="founder-check-list">
                {headTruths.map((item) => (
                  <li key={item}><span><CheckIcon /></span>{item}</li>
                ))}
              </ul>
              <p className="founder-bold-paragraph">
                OUR LORD JESUS CHRIST IS THE HEAD OF THE CHURCH, WHICH IS HIS BODY. All believers are called to remain united in Him, following His teachings and reflecting His character in their daily lives.
              </p>
              <p>
                Therefore, GOD’S FAMILY MINISTRY acknowledges Almighty God as the Supreme Lord over all creation and Jesus Christ as the Head of His Church.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW GOD CARES */}
      <section className="founder-section founder-soft-section">
        <div className="founder-container">
          <div className="founder-content-layout">
            <div className="founder-feature-panel">
              <HandHeart size={35} />
              <span>03</span>
              <h3>GOD’S LOVE AND CARE</h3>
              <p>His care and goodness are revealed throughout creation.</p>
            </div>
            <div className="founder-content">
              <h2>3. HOW DOES ALMIGHTY GOD CARE FOR HIS UNIVERSAL FAMILY?</h2>
              <p>
                Almighty God is loving, merciful, compassionate and faithful. His care and goodness are revealed throughout His creation and especially through His relationship with humanity.
              </p>
              <h3>The Holy Bible teaches us that:</h3>
              <ul className="founder-check-list">
                {careTruths.map((item) => (
                  <li key={item}><span><CheckIcon /></span>{item}</li>
                ))}
              </ul>
              <p>
                God's love does not mean that His children will never experience suffering, sickness, difficulties, persecution or trials. Even in the midst of such circumstances, He promises His presence, grace, comfort and strength.
              </p>
            </div>
          </div>

          <div className="founder-highlight-banner founder-highlight-orange">
            <Heart size={24} />
            <p>
              WHAT A WONDERFUL GOD WE SERVE! HIS LOVE IS UNFAILING, HIS MERCY IS ABUNDANT AND HIS FAITHFULNESS ENDURES FOREVER.
            </p>
          </div>
        </div>
      </section>

      <ContactSection
        firstTitle="LOVE AND COMPASSION MOBILE NUMBER"
        secondTitle="PHONE NUMBER FOR CHARITY"
      />

      {/* 4. GOD'S EXPECTATIONS */}
      <section className="founder-section">
        <div className="founder-container">
          <SectionHeading
            eyebrow="LIVING ACCORDING TO GOD'S WORD"
            title="4. WHAT DOES ALMIGHTY GOD EXPECT FROM HIS UNIVERSAL FAMILY?"
          />
          <div className="founder-section-intro">
            <p>
              God created humanity with a purpose. He desires that people should know Him, love Him, obey His Word and live according to His divine principles.
            </p>
            <p>
              Therefore, every individual and family should seek to understand and follow God's will.
            </p>
            <h3>The Almighty God desires that:</h3>
          </div>
          <div className="founder-expectations-grid">
            {expectations.map((item, index) => (
              <article className="founder-expectation-card" key={item.title}>
                <div className="founder-expectation-number">{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.values && (
                    <div className="founder-values-tags">
                      {item.values.map((value) => (
                        <span key={value}>{value}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY ESTABLISHED */}
      <section className="founder-section founder-soft-section">
        <div className="founder-container">
          <div className="founder-content-layout founder-reverse-layout">
            <div className="founder-feature-panel founder-navy-panel">
              <Church size={35} />
              <span>05</span>
              <h3>OUR MINISTRY</h3>
              <p>Serving people through the love of Christ.</p>
            </div>
            <div className="founder-content">
              <h2>5. WHY WAS GOD’S FAMILY MINISTRY ESTABLISHED?</h2>
              <p>
                With a sincere heart, a deep burden for humanity and a desire to obey the Word of God, GOD’S FAMILY MINISTRY – THE UNIVERSAL FAMILY was established in accordance with the spiritual vision, calling and guidance that I believe God has placed in my heart through the Holy Spirit.
              </p>
              <p>
                The purpose of establishing this ministry is to glorify Almighty God, proclaim the Gospel of Jesus Christ, encourage people to live holy and righteous lives, and extend God's love, care and compassion to suffering individuals and families throughout the world.
              </p>
              <h3>Our ministry is committed to the following spiritual and humanitarian objectives:</h3>
              <NumberedList items={ministryObjectives} />
              <p>
                Our desire is not to seek personal recognition, fame or worldly honour, but to glorify God and faithfully serve His people.
              </p>
              <div className="founder-motto-box">
                <Star size={23} />
                <div>
                  <span>OUR MOTTO IS:</span>
                  <strong>"SERVING GOD BY SERVING HIS PEOPLE."</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CORE VALUES */}
      <section className="founder-section">
        <div className="founder-container">
          <SectionHeading
            eyebrow="THE FOUNDATION OF OUR MINISTRY"
            title="6. OUR CORE VALUES – THE FOUNDATION OF OUR MINISTRY"
            description="The entire ministry of GOD’S FAMILY is founded upon the following Biblical and spiritual values:"
          />
          <div className="founder-values-grid">
            {coreValues.map(([title, text], index) => (
              <article className="founder-value-card" key={title}>
                <span className="founder-value-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="founder-value-icon">
                  {index % 3 === 0 ? <Heart size={21} /> : index % 3 === 1 ? <Cross size={21} /> : <HandHeart size={21} />}
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MESSAGE TO THE WORLD */}
      <section className="founder-section founder-world-section">
        <div className="founder-container">
          <SectionHeading
            eyebrow="A MESSAGE OF LOVE, PEACE AND UNITY"
            title="7. OUR MESSAGE TO THE WHOLE WORLD"
          />
          <div className="founder-world-card">
            <div className="founder-world-icon"><Globe2 size={42} /></div>
            <h3>Respected and Beloved People of the World,</h3>
            <p>
              We may belong to different countries, speak different languages, follow different cultures and come from different social backgrounds. We may have different traditions, customs and ways of life. Nevertheless, we are all human beings created by the same Almighty God.
            </p>
            <p>
              No person should be hated, rejected, neglected, humiliated or discriminated against because of their background, appearance, financial condition, disability or circumstances.
            </p>
            <p>
              Let us learn to love one another, respect one another, forgive one another and care for one another.
            </p>
            <p>
              Let us not allow hatred, jealousy, pride, selfishness, discrimination, violence or division to destroy our families and societies.
            </p>
            <p>
              Instead, let us build a world where love replaces hatred, forgiveness replaces bitterness, peace replaces conflict, compassion replaces cruelty and hope replaces despair.
            </p>
            <p>
              Let us remember the words of our Lord Jesus Christ and become instruments of His love and peace wherever we live.
            </p>
            <p>
              Dear Friends, the world needs more love, more compassion, more kindness, more forgiveness and more people who are willing to serve others with sincere hearts.
            </p>
            <p>
              Let us begin this transformation in our own homes, in our families, in our communities and throughout the world.
            </p>
            <div className="founder-world-points">
              <div><Heart size={19} /><span>Let every home become a place of love, prayer, peace, forgiveness and righteousness.</span></div>
              <div><Sprout size={19} /><span>Let every individual become an instrument of goodness.</span></div>
              <div><Users size={19} /><span>Let every family become a blessing to other families.</span></div>
              <div><Cross size={19} /><span>And let every believer become a faithful witness of Jesus Christ.</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SPECIAL INVITATION */}
      <section className="founder-section founder-invitation-section">
        <div className="founder-container">
          <div className="founder-invitation-card">
            <div className="founder-invitation-icon"><HeartHandshake size={38} /></div>
            <span className="founder-eyebrow">YOU ARE WARMLY INVITED</span>
            <h2>8. A SPECIAL INVITATION TO JOIN GOD’S FAMILY MINISTRY</h2>
            <h3>Dear Brothers and Sisters, and Beloved Friends throughout the World,</h3>
            <p>
              With great love and humility, I invite you to become a part of the vision and mission of GOD’S FAMILY – THE UNIVERSAL FAMILY.
            </p>
            <p>
              Join us in prayer, evangelism, humanitarian service, love and compassion.
            </p>
            <div className="founder-invitation-options">
              <div><HeartHandshake size={22} /><p>If you have a burden to pray for others, join us as a Prayer Partner.</p></div>
              <div><HandHeart size={22} /><p>If you have a desire to serve the poor and needy, join us in our Love and Compassion Ministry.</p></div>
              <div><Send size={22} /><p>If you have a passion for sharing the Gospel, participate in our Evangelism and Soul-Winning Ministry.</p></div>
              <div><Users size={22} /><p>If you wish to support suffering individuals and families, become a supporter, volunteer, member or sponsor according to your ability and willingness.</p></div>
            </div>
            <p>
              Your prayers, encouragement, participation, voluntary contributions and support can help us reach more people and families who need love, care, prayer and assistance.
            </p>
            <div className="founder-invitation-highlight">
              TOGETHER, LET US MAKE A DIFFERENCE IN THE LIVES OF PEOPLE THROUGHOUT THE WORLD!
            </div>
            <p>
              Remember, you do not need to be wealthy or famous to become a blessing to someone. Even a small act of kindness, a sincere prayer, a comforting word or a helping hand can bring hope and happiness into another person's life.
            </p>
            <p>
              Let us join hands and hearts to fulfil this wonderful mission of serving God by serving His people.
            </p>
            <p>
              May Almighty God bless you, your family and everything you do for His glory.
            </p>
            <div className="founder-signature">
              <span>With love, prayers and heartfelt Christian greetings,</span>
              <strong>Pastor Pranaya Ranjan Pani</strong>
              <b>Founder Cum President</b>
              <b>GOD’S FAMILY – THE UNIVERSAL FAMILY</b>
              <span>Serving God by Serving His People.</span>
            </div>
          </div>
        </div>
      </section>

      {/* BIBLICAL FOUNDATION */}
      <section className="founder-section founder-bible-section">
        <div className="founder-container">
          <div className="founder-bible-heading">
            <div className="founder-bible-icon"><BookOpen size={32} /></div>
            <span className="founder-eyebrow">ROOTED IN THE WORD OF GOD</span>
            <h2>BIBLICAL FOUNDATION OF GOD’S FAMILY – The Universal Family</h2>
            <p>
              The following Scriptures form the Biblical foundation for our spiritual vision, identity, faith and ministry.
            </p>
          </div>

          <div className="founder-bible-grid">
            {biblicalFoundation.map((item, index) => (
              <article className="founder-bible-card" key={item.title}>
                <span className="founder-bible-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="founder-bible-card-icon"><BookOpen size={19} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="founder-final-cta">
        <div className="founder-container">
          <div className="founder-final-icon"><HeartHandshake size={32} /></div>
          <h2>GOD’S FAMILY – THE UNIVERSAL FAMILY</h2>
          <p>Serving God by Serving His People.</p>
          <span>Love • Care • Compassion • Prayer • Unity</span>
          <a href="/prayer-request">
            REQUEST PRAYER <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}

function CheckIcon() {
  return <ShieldCheck size={15} />;
}

export default FounderPage;

import { useState } from "react";
import {
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  HeartPulse,
  UsersRound,
  House,
  Wallet,
  Baby,
  Heart,
  Sun,
} from "lucide-react";
import "../../styles/pages/familyBlessings/HusbandAndWifePage.css";
import "../../styles/pages/familyBlessings/MiracleOfGodPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videos = [
  "sbMXCc8WWaA",
  "rDX3HgHd724",
  "Hv4uH_ryAJQ",
  "FgJ9MDHIO14",
  "k-WrQmUg9GM",
  "Mjpf3sNiV0w",
  "XYYCh99JrZM",
  "ntX0tYayypw",
];

const miracleAreas = [
  {
    title: "Miracle of Healing:",
    text: "Pray for family members suffering from sickness, weakness, pain and physical difficulties. Ask God for healing, strength, comfort and restoration, while also seeking appropriate medical treatment.",
  },
  {
    title: "Miracle of Family Peace:",
    text: "Pray that God will remove hatred, bitterness, anger, misunderstandings and divisions, and help family members live together with love, patience, forgiveness and unity.",
  },
  {
    title: "Miracle of Financial Provision:",
    text: "Pray for God's wisdom, provision and guidance for families struggling with debts, poverty, unemployment and financial burdens.",
  },
  {
    title: "Miracle for Children:",
    text: "Pray for children's health, education, protection, good character, obedience and a bright future in the hands of God.",
  },
  {
    title: "Miracle in Marriage:",
    text: "Pray for husbands and wives to experience renewed love, mutual understanding, faithfulness, respect and happiness in their married lives.",
  },
  {
    title: "Miracle of Deliverance:",
    text: "Pray for freedom from sinful habits, destructive influences, fear, addictions and every kind of spiritual bondage.",
  },
  {
    title: "Miracle of Hope:",
    text: "Pray that God will comfort those who are discouraged, strengthen those who are weak and give hope to those who feel that their lives have reached a hopeless situation.",
  },
  {
    title: "Miracle of Spiritual Transformation:",
    text: "Pray that every family member will know Jesus Christ, grow in faith, receive God's wisdom and walk in the light of His Word.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Genesis 18:14",
    text: "Is any thing too hard for the LORD? At the time appointed I will return unto thee, according to the time of life, and Sarah shall have a son.",
  },
  {
    reference: "Exodus 14:14",
    text: "The LORD shall fight for you, and ye shall hold your peace.",
  },
  {
    reference: "Deuteronomy 31:8",
    text: "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.",
  },
  {
    reference: "Psalm 30:5",
    text: "For his anger endureth but a moment; in his favour is life: weeping may endure for a night, but joy cometh in the morning.",
  },
  {
    reference: "Psalm 34:17",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Psalm 46:1",
    text: "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 55:22",
    text: "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
  },
  {
    reference: "Psalm 126:5",
    text: "They that sow in tears shall reap in joy.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Jeremiah 32:27",
    text: "Behold, I am the LORD, the God of all flesh: is there any thing too hard for me?",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 19:26",
    text: "But Jesus beheld them, and said unto them, With men this is impossible; but with God all things are possible.",
  },
  {
    reference: "Mark 9:23",
    text: "Jesus said unto him, If thou canst believe, all things are possible to him that believeth.",
  },
  {
    reference: "Luke 1:37",
    text: "For with God nothing shall be impossible.",
  },
  {
    reference: "John 11:40",
    text: "Jesus saith unto her, Said I not unto thee, that, if thou wouldest believe, thou shouldest see the glory of God?",
  },
  {
    reference: "Romans 8:28",
    text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
  },
  {
    reference: "2 Corinthians 12:9",
    text: "And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness. Most gladly therefore will I rather glory in my infirmities, that the power of Christ may rest upon me.",
  },
  {
    reference: "Ephesians 3:20",
    text: "Now unto him that is able to do exceeding abundantly above all that we ask or think, according to the power that worketh in us,",
  },
  {
    reference: "Philippians 4:13",
    text: "I can do all things through Christ which strengtheneth me.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "Revelation 21:4",
    text: "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.",
  },
];

const prayerParagraphs = [
  "We come before Your holy presence in the mighty and precious name of our Lord and Saviour Jesus Christ.",
  "Heavenly Father, You are the Almighty God, the Creator of heaven and earth, and the God of miracles. Nothing is impossible for You. Lord, we bring every family visiting this website before Your throne of grace. You know every family member, every hidden pain, every silent tear, every sickness, every difficulty and every burden that they are carrying.",
  "O Lord, kindly look upon every family with Your mercy and compassion. Wipe away their tears, comfort their broken hearts, strengthen the weak and give hope to those who are discouraged. Stretch forth Your mighty hand upon those who are suffering from sickness and pain. Grant them healing, strength and restoration, and guide them towards the right medical care and treatment.",
  "Father, kindly bring peace into troubled families. Remove hatred, bitterness, anger and misunderstandings. Teach husbands and wives to love and respect one another. Bless parents with wisdom and strength. Protect children and guide them towards a bright and blessed future.",
  "Lord, kindly open doors of employment and provide wisdom for those struggling in their jobs and businesses. Remember families facing financial difficulties, debts and uncertainty. Give them opportunities, guidance, provision and the strength to overcome their challenges.",
  "Almighty Father, deliver every family member from sinful habits, destructive influences, fear and spiritual darkness. Fill their hearts with the light of Your Holy Spirit. Let Your divine presence dwell in every home. Bring salvation to those who have not yet accepted Jesus Christ as their personal Saviour.",
  "O Lord, we ask You to perform Your mighty work in the lives of these families according to Your perfect will. Where there is sorrow, bring comfort. Where there is confusion, give wisdom. Where there is weakness, provide strength. Where there is fear, give courage. Where there is division, guide them towards peace and reconciliation.",
  "Father, help every family to remain faithful in prayer, fasting, Bible reading and obedience to Your Word. May every member grow in the knowledge and grace of our Lord Jesus Christ.",
  "Thank You, Father, because You hear our prayers and never abandon those who trust in You. We surrender every family into Your loving hands.",
];

function ContactPanel({ heading }) {
  return (
    <div className="haw-contact-panel">
      <div className="haw-contact-heading">
        <span className="haw-contact-icon">
          <Phone size={21} />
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
              title={`Miracle of God video ${index + 1}`}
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

export default function MiracleOfGodPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old" ? oldTestamentVerses : newTestamentVerses;

  return (
    <div className="haw-page">
      <section className="haw-hero">
        <div className="haw-hero-pattern" />

        <div className="haw-hero-decoration">
          <Sparkles />
        </div>

        <div className="haw-hero-content">
          <span className="haw-hero-label">FAMILY BLESSINGS</span>

          <h1>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h1>

          <div className="haw-hero-divider" />

          <p className="haw-hero-tagline">
            The Almighty God Is a God of Miracles
          </p>
        </div>

        <div className="haw-hero-bottom">
          <span>
            <HeartHandshake size={16} />
            MIRACLE OF GOD
          </span>
        </div>
      </section>

      <section className="haw-intro-section">
        <div className="container">
          <div className="haw-intro-layout">
            <div className="haw-intro-mark">
              <Sparkles size={42} />
            </div>

            <div className="haw-intro-copy">
              <div className="haw-section-heading">
                <span className="haw-heading-icon">
                  <HeartHandshake size={22} />
                </span>

                <div>
                  <span className="haw-section-kicker">
                    SUBMENU 6 - MIRACLE OF GOD
                  </span>

                  <h2>The Almighty God Is a God of Miracles</h2>
                </div>
              </div>

              <p>
                Our Almighty God is the Creator of heaven and earth, the giver
                of life, the source of all blessings and the God of miracles.
                Nothing is impossible for Him. His power is greater than every
                problem, His love is greater than every pain, and His grace is
                sufficient for every difficult situation.
              </p>

              <p>
                There are many families who are silently passing through painful
                circumstances. Some families are suffering because of sickness,
                financial difficulties, unemployment, misunderstandings, broken
                relationships, disappointments, fear, loneliness and unexpected
                troubles. Some family members are shedding tears without anyone
                knowing their pain. Some parents are worried about their
                children's future, some husbands and wives are struggling to
                maintain peace in their marriages, and some children are growing
                up in difficult situations.
              </p>

              <p>
                Dear beloved brothers and sisters, never lose hope! Our God sees
                every tear, hears every prayer and understands every difficulty.
                He is able to open doors where there seems to be no way, provide
                strength when we feel weak, bring comfort when our hearts are
                broken and give wisdom when we do not know what to do.
              </p>

              <p>
                The Bible declares in Luke 1:37, "For with God nothing shall be
                impossible." Therefore, whatever challenges your family is
                facing today, bring them before the Lord in prayer. Believe in
                His power, trust His promises and patiently wait for His perfect
                timing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mog-miracles-section">
        <div className="container">
          <div className="mog-section-heading">
            <span className="mog-heading-icon">
              <ShieldCheck size={25} />
            </span>
            <h2>God's Miracle Can Change the Situation of Your Family</h2>
            <p>
              The Almighty God is able to work in every area of family life. We
              encourage every family member to seek His help with faith and a
              sincere heart.
            </p>
          </div>

          <div className="mog-miracles-grid">
            {[
              {
                icon: HeartHandshake,
                title: "Miracle of Healing",
                text: "Pray for family members suffering from sickness, weakness, pain and physical difficulties. Ask God for healing, strength, comfort and restoration, while also seeking appropriate medical treatment.",
              },
              {
                icon: House,
                title: "Miracle of Family Peace",
                text: "Pray that God will remove hatred, bitterness, anger, misunderstandings and divisions, and help family members live together with love, patience, forgiveness and unity.",
              },
              {
                icon: Wallet,
                title: "Miracle of Financial Provision",
                text: "Pray for God's wisdom, provision and guidance for families struggling with debts, poverty, unemployment and financial burdens.",
              },
              {
                icon: Baby,
                title: "Miracle for Children",
                text: "Pray for children's health, education, protection, good character, obedience and a bright future in the hands of God.",
              },
              {
                icon: Heart,
                title: "Miracle in Marriage",
                text: "Pray for husbands and wives to experience renewed love, mutual understanding, faithfulness, respect and happiness in their married lives.",
              },
              {
                icon: ShieldCheck,
                title: "Miracle of Deliverance",
                text: "Pray for freedom from sinful habits, destructive influences, fear, addictions and every kind of spiritual bondage.",
              },
              {
                icon: Sun,
                title: "Miracle of Hope",
                text: "Pray that God will comfort those who are discouraged, strengthen those who are weak and give hope to those who feel that their lives have reached a hopeless situation.",
              },
              {
                icon: Cross,
                title: "Miracle of Spiritual Transformation",
                text: "Pray that every family member will know Jesus Christ, grow in faith, receive God's wisdom and walk in the light of His Word.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="mog-miracle-card" key={item.title}>
                  <div className="mog-card-top">
                    <span className="mog-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mog-card-icon">
                      <Icon size={23} />
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="mog-card-accent" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="haw-contact-section">
        <div className="container">
          <div className="haw-contact-grid">
            <ContactPanel heading="EMERGENCY PAYER HELPLINE CONTACT -" />
            <ContactPanel heading="EMERGENCY PAYER HELPLINE -" />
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
              <span className="haw-section-kicker">GOD'S WORD</span>

              <h2>IMPORTANT HOLY BIBLE VERSES (KJV)</h2>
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
              <span className="haw-section-kicker">LET US PRAY TOGETHER</span>

              <h2>HEARTFELT PRAYER FOR MIRACLE IN EVERY FAMILY</h2>

              <div className="haw-prayer-text">
                <p>
                  <strong>Almighty Heavenly Father,</strong>
                </p>

                {prayerParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <p>
                  <strong>
                    In the mighty and precious name of our Lord Jesus Christ, we
                    pray. Amen and Amen!
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="haw-prayer-section">
        <div className="container">
          <div className="haw-prayer-content">
            <div className="haw-prayer-icon">
              <House size={30} />
            </div>

            <div>
              <h2>GOD’S FAMILY – INTERNATIONAL PRAYER LINE</h2>

              <p>
                <em>
                  WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE AND
                  FAMILIES OF THE WORLD.
                </em>
              </p>

              <p>
                <strong>
                  Stay Connected with GOD’S FAMILY. Let Us Pray Together, Grow
                  Together and Walk Together in the Love and Grace of Jesus
                  Christ.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

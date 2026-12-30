
import { useState } from "react";
import {
  HeartHandshake,
  Cross,
  BookOpen,
  ShieldCheck,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  CheckCircle2,
} from "lucide-react";
import "../../styles/pages/deliverance/DeliveranceFromSinsPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "beejkCYbFUM",
  "6qPjmSxTbV8",
  "TRT0Mw6JCXg",
  "H2nz8tAdSvc",
];

const secondVideos = [
  "bkPoJbpiZ88",
  "J_gwkRK9l6E",
  "yc0WqggCNKA",
  "ibFKtahdhCo",
];

const struggles = [
  "Anger, hatred, jealousy, pride and bitterness.",
  "Lies, dishonesty, cheating and deception.",
  "Unforgiveness, revenge and harmful relationships.",
  "Sexual immorality and destructive desires.",
  "Alcohol or drug misuse and other addictive behaviours.",
  "Gambling, greed and uncontrolled desires.",
  "Negative thoughts and repeated sinful actions.",
  "Any habit that damages their relationship with God and others.",
];

const steps = [
  {
    title: "Acknowledge and Confess",
    text: "Honestly recognise your sins and confess them before God.",
  },
  {
    title: "Repent Sincerely",
    text: "Turn away from sinful activities and make a genuine decision to follow God's ways.",
  },
  {
    title: "Believe in Jesus Christ",
    text: "Trust in His death and resurrection and receive the forgiveness and salvation He offers.",
  },
  {
    title: "Renew Your Mind",
    text: "Read and meditate on the Holy Bible, allowing God's Word to guide your thoughts and decisions.",
  },
  {
    title: "Depend on the Holy Spirit",
    text: "Seek God's strength to resist temptation and develop self-control and godly character.",
  },
  {
    title: "Walk in Christian Fellowship",
    text: "Receive encouragement, accountability and prayer support from mature believers.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Psalm 32:5",
    text: "I acknowledge my sin unto thee, and mine iniquity have I not hid. I said, I will confess my transgressions unto the LORD; and thou forgavest the iniquity of my sin. Selah.",
  },
  {
    reference: "Psalm 51:10",
    text: "Create in me a clean heart, O God; and renew a right spirit within me.",
  },
  {
    reference: "Psalm 51:17",
    text: "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, thou wilt not despise.",
  },
  {
    reference: "Psalm 119:9",
    text: "Wherewithal shall a young man cleanse his way? by taking heed thereto according to thy word.",
  },
  {
    reference: "Proverbs 28:13",
    text: "He that covereth his sins shall not prosper: but whoso confesseth and forsaketh them shall have mercy.",
  },
  {
    reference: "Isaiah 1:18",
    text: "Come now, and let us reason together, saith the LORD: though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
  },
  {
    reference: "Isaiah 55:7",
    text: "Let the wicked forsake his way, and the unrighteous man his thoughts: and let him return unto the LORD, and he will have mercy upon him; and to our God, for he will abundantly pardon.",
  },
  {
    reference: "Ezekiel 18:30",
    text: "Therefore I will judge you, O house of Israel, every one according to his ways, saith the Lord GOD. Repent, and turn yourselves from all your transgressions; so iniquity shall not be your ruin.",
  },
  {
    reference: "Ezekiel 36:26",
    text: "A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh.",
  },
  {
    reference: "Micah 7:18",
    text: "Who is a God like unto thee, that pardoneth iniquity, and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because he delighteth in mercy.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 1:21",
    text: "And she shall bring forth a son, and thou shalt call his name JESUS: for he shall save his people from their sins.",
  },
  {
    reference: "John 1:29",
    text: "The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world.",
  },
  {
    reference: "John 8:36",
    text: "If the Son therefore shall make you free, ye shall be free indeed.",
  },
  {
    reference: "Romans 6:6",
    text: "Knowing this, that our old man is crucified with him, that the body of sin might be destroyed, that henceforth we should not serve sin.",
  },
  {
    reference: "Romans 6:14",
    text: "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
  },
  {
    reference: "Romans 6:23",
    text: "For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.",
  },
  {
    reference: "1 Corinthians 10:13",
    text: "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
  },
  {
    reference: "Galatians 5:16",
    text: "This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.",
  },
  {
    reference: "1 John 1:9",
    text: "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.",
  },
  {
    reference: "1 John 3:9",
    text: "Whosoever is born of God doth not commit sin; for his seed remaineth in him: and he cannot sin, because he is born of God.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="sins-video-grid">
      {videos.map((video, index) => (
        <a
          className="sins-video-card"
          href={`https://youtu.be/${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Watch video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${video}/hqdefault.jpg`}
            alt={`Deliverance from sins video ${index + 1}`}
            loading="lazy"
          />
          <span className="sins-video-play">
            <PlayCircle size={38} />
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="sins-contact-numbers">
      {contacts.map((number) => (
        <div className="sins-contact-item" key={number}>
          <span className="sins-contact-phone">{number}</span>
          <div className="sins-contact-actions">
            <a href={`tel:${number}`}>
              <Phone size={15} />
              Call
            </a>
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function VerseList({ verses, startNumber = 1 }) {
  return (
    <div className="sins-verses-grid">
      {verses.map((verse, index) => (
        <article className="sins-verse-card" key={verse.reference}>
          <span className="sins-verse-number">{startNumber + index}</span>
          <div>
            <h4>{verse.reference}</h4>
            <p>“{verse.text}”</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function DeliveranceFromSinsPage() {
  const [activeTestament, setActiveTestament] = useState("old");

  return (
    <main className="sins-page">
      {/* HERO */}
      <section className="sins-hero">
        <div className="sins-hero-orbit sins-orbit-one" />
        <div className="sins-hero-orbit sins-orbit-two" />

        <div className="sins-container sins-hero-content">
          <div className="sins-eyebrow">
            <ShieldCheck size={17} />
            <span>DELIVERANCE</span>
          </div>

          <h1>DELIVERANCE FROM SINS</h1>

          <div className="sins-hero-divider" />

          <h2>
            COMPLETE FREEDOM FROM SINFUL HABITS AND DESTRUCTIVE BEHAVIOUR
            THROUGH JESUS CHRIST
          </h2>
        </div>
      </section>

      <div className="sins-container">
        {/* INTRODUCTION */}
        <section className="sins-intro sins-section">
          <div className="sins-intro-icon">
            <Cross size={35} />
          </div>

          <div className="sins-intro-content">
            <p>
              Sin separates people from the will of God and can gradually
              damage their spiritual lives, relationships, families and
              future. Many people sincerely desire to change, but find
              themselves repeatedly falling into the same sinful habits and
              destructive activities. Some struggle with anger, hatred,
              jealousy, pride, dishonesty, greed, unforgiveness, sexual
              immorality, substance misuse, gambling or other behaviours that
              control their lives.
            </p>

            <p>
              The good news of the Gospel is that Jesus Christ came to save us
              from sin and offer us a new beginning. No one needs to remain a
              prisoner of past mistakes. Through sincere repentance, faith in
              Jesus Christ and the transforming power of the Holy Spirit, we
              can begin a new life in righteousness.
            </p>

            <p>
              At <strong>GOD’S FAMILY</strong>, we offer prayer and biblical
              encouragement to people who sincerely desire freedom from
              sinful habits and a closer relationship with God.
            </p>
          </div>
        </section>

        {/* PRAYER SUPPORT */}
        <section className="sins-section">
          <div className="sins-section-heading">
            <span className="sins-eyebrow-text">
              PRAYER AND BIBLICAL ENCOURAGEMENT
            </span>
            <h2>OUR PRAYER SUPPORT FOR DELIVERANCE FROM SINS</h2>
            <div className="sins-heading-line" />
          </div>

          <h3 className="sins-subheading">
            We pray for people who are struggling with:
          </h3>

          <div className="sins-struggles-grid">
            {struggles.map((item, index) => (
              <div className="sins-struggle-card" key={item}>
                <span className="sins-struggle-icon">
                  <CheckCircle2 size={19} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* HOW TO OVERCOME SIN */}
        <section className="sins-overcome sins-section">
          <div className="sins-section-heading">
            <span className="sins-eyebrow-text">
              REPENTANCE, FAITH AND A NEW LIFE
            </span>
            <h2>HOW CAN WE OVERCOME SIN?</h2>
            <div className="sins-heading-line" />
          </div>

          <div className="sins-steps-grid">
            {steps.map((step, index) => (
              <article className="sins-step-card" key={step.title}>
                <span className="sins-step-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ENCOURAGEMENT */}
        <section className="sins-encouragement sins-section">
          <div className="sins-encouragement-icon">
            <HeartHandshake size={30} />
          </div>
          <div>
            <p>
              Dear friend, do not allow guilt, shame or past failures to
              convince you that change is impossible. God's grace calls you
              to repentance and a transformed life. If you are struggling
              with addiction or compulsive behaviour, appropriate counselling,
              treatment and support groups can also help you in your recovery.
            </p>
            <h3>
              Come to Jesus Christ with a sincere heart. He offers forgiveness,
              hope and the opportunity to begin again.
            </h3>
          </div>
        </section>

        {/* CONTACT */}
        <section className="sins-contact-section sins-section">
          <div className="sins-contact-heading">
            <h2>ONLINE PRAYER CONTACT NUMBER -</h2>
            <span>WhatsApp No.</span>
          </div>

          <ContactNumbers />
        </section>

        {/* FIRST VIDEO GROUP */}
        <section className="sins-video-section sins-section">
          <div className="sins-video-layout">
            <div className="sins-video-column">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="sins-video-text">
              <p>
                Sin separates people from the will of God and can gradually
                damage their spiritual lives, relationships, families and
                future. Many people sincerely desire to change, but find
                themselves repeatedly falling into the same sinful habits and
                destructive activities.
              </p>
              <p>
                The good news of the Gospel is that Jesus Christ came to save
                us from sin and offer us a new beginning. No one needs to
                remain a prisoner of past mistakes.
              </p>
            </div>
          </div>
        </section>

        {/* SECOND VIDEO GROUP */}
        <section className="sins-video-section sins-section">
          <div className="sins-video-layout sins-video-layout-reverse">
            <div className="sins-video-text">
              <p>
                Through sincere repentance, faith in Jesus Christ and the
                transforming power of the Holy Spirit, we can begin a new
                life in righteousness.
              </p>
              <p>
                At <strong>GOD’S FAMILY</strong>, we offer prayer and biblical
                encouragement to people who sincerely desire freedom from
                sinful habits and a closer relationship with God.
              </p>
            </div>

            <div className="sins-video-column">
              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </section>

        {/* BIBLE VERSES */}
        <section className="sins-bible-section sins-section">
          <div className="sins-section-heading">
            <span className="sins-eyebrow-text">
              THE WORD OF GOD
            </span>
            <h2>HOLY BIBLE VERSES – KJV</h2>
            <div className="sins-heading-line" />
          </div>

          <div className="sins-testament-tabs">
            <button
              type="button"
              className={activeTestament === "old" ? "active" : ""}
              onClick={() => setActiveTestament("old")}
            >
              <BookOpen size={17} />
              Old Testament – 10 Verses
            </button>

            <button
              type="button"
              className={activeTestament === "new" ? "active" : ""}
              onClick={() => setActiveTestament("new")}
            >
              <Cross size={17} />
              New Testament – 10 Verses
            </button>
          </div>

          {activeTestament === "old" ? (
            <VerseList verses={oldTestamentVerses} />
          ) : (
            <VerseList verses={newTestamentVerses} startNumber={11} />
          )}
        </section>

        {/* HEARTFELT PRAYER */}
        <section className="sins-prayer-section sins-section">
          <div className="sins-prayer-icon">
            <HandHeart size={36} />
          </div>

          <div className="sins-prayer-content">
            <span className="sins-eyebrow-text">
              PRAYER FOR FORGIVENESS AND TRANSFORMATION
            </span>
            <h2>OUR HEARTFELT PRAYER FOR DELIVERANCE FROM SINS</h2>

            <p>
              Heavenly Father, our loving and merciful God, we come before You
              in the precious name of Jesus Christ.
            </p>

            <p>
              Lord, we acknowledge that we have sinned against You in our
              thoughts, words and actions. Please forgive us, cleanse our
              hearts and create within us a clean spirit.
            </p>

            <p>
              Father, we pray for everyone who is struggling with anger,
              hatred, jealousy, pride, dishonesty, addiction, unforgiveness
              and every destructive habit. Give them the courage to
              acknowledge their struggles and the strength to turn away from
              sinful activities.
            </p>

            <p>
              Lord Jesus, help us to overcome temptation and walk in
              righteousness. Renew our minds through Your Word and fill us
              with the Holy Spirit. Teach us to love, forgive, speak
              truthfully and live with humility and self-control.
            </p>

            <p>
              Strengthen those who are trying to change. When they stumble,
              help them seek Your forgiveness and continue their journey
              towards a transformed life.
            </p>

            <p>
              May our thoughts, words and actions bring glory to Your holy
              name.
            </p>

            <p className="sins-prayer-ending">
              In the precious name of Jesus Christ, we pray. Amen.
            </p>
          </div>
        </section>

        {/* FINAL CONTACT HEADINGS */}
        <section className="sins-final-contact sins-section">
          <div className="sins-final-contact-heading">
            <h2>SUBMIT YOUR PRAYER REQUEST -</h2>
            <span>WhatsApp No.</span>
          </div>

          <div className="sins-final-contact-heading sins-final-contact-heading-last">
            <h2>SHARE YOUR PRAYER REQUEST -</h2>
            <span>WhatsApp No.</span>
          </div>
        </section>
      </div>
    </main>
  );
}

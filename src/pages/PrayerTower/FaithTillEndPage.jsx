import { useState } from "react";
import {
  BookOpen,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  PlayCircle,
  ShieldCheck,
  Cross,
  HandHeart,
  Users,
  Crown,
  Flame,
} from "lucide-react";

import "../../styles/pages/prayerTower/FaithTillEndPage.css";

const contacts = [
  {
    number: "+918754054789",
    tel: "+918754054789",
    whatsapp: "918754054789",
  },
  {
    number: "+919677486631",
    tel: "+919677486631",
    whatsapp: "919677486631",
  },
  {
    number: "+918124013328",
    tel: "+918124013328",
    whatsapp: "918124013328",
  },
  {
    number: "+918754685724",
    tel: "+918754685724",
    whatsapp: "918754685724",
  },
];

const videoGroups = [
  [
    { id: "_wv5gmtC48o", title: "Faith Till End Video 1" },
    { id: "tYn9y7kdC-M", title: "Faith Till End Video 2" },
    { id: "uTKxzxFF2Jo", title: "Faith Till End Video 3" },
    { id: "ridR5mkzH8A", title: "Faith Till End Video 4" },
  ],
  [
    { id: "MuQJKsa6mCA", title: "Faith Till End Video 5" },
    { id: "XK8su0Eawqg", title: "Faith Till End Video 6" },
    { id: "KcRCz3-j5-E", title: "Faith Till End Video 7" },
    { id: "JVycM8-VgI8", title: "Faith Till End Video 8" },
  ],
];

const faithSteps = [
  {
    title: "Keep Our Eyes on Jesus",
    text: "Jesus Christ must remain the centre of our faith. We should depend upon Him rather than being controlled by fear, discouragement or the opinions of others.",
    icon: Cross,
  },
  {
    title: "Continue in Prayer",
    text: "A consistent prayer life helps us remain close to God. Even when we do not understand our circumstances, we can continue trusting Him and seeking His guidance.",
    icon: Heart,
  },
  {
    title: "Remain Rooted in God's Word",
    text: "Scripture strengthens our faith, teaches us truth and reminds us of God's promises. We must study it regularly and obey its teachings.",
    icon: BookOpen,
  },
  {
    title: "Endure Trials with Patience",
    text: "Difficult seasons are part of life. We should not allow suffering to destroy our trust in God. Instead, we should seek His strength and continue doing what is right.",
    icon: ShieldCheck,
  },
  {
    title: "Resist Temptation and Sin",
    text: "We must remain watchful and depend upon the Holy Spirit to overcome temptation. When we fail, we should repent sincerely and return to God.",
    icon: Flame,
  },
  {
    title: "Continue in Love and Good Works",
    text: "True faith should be reflected in love, forgiveness, kindness, humility and service to others. We should never become tired of doing good.",
    icon: HandHeart,
  },
  {
    title: "Encourage One Another",
    text: "Christian fellowship helps us remain strong. We should pray for one another, support those who are weak and encourage believers to remain faithful.",
    icon: Users,
  },
  {
    title: "Look Forward to the Crown of Life",
    text: "The Bible promises the crown of life to those who love the Lord and endure temptation. This promise encourages us to remain steadfast and faithful.",
    icon: Crown,
  },
];

const oldTestament = [
  {
    reference: "Deuteronomy 31:6",
    verse:
      "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
  },
  {
    reference: "Psalm 27:14",
    verse:
      "Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD.",
  },
  {
    reference: "Psalm 31:24",
    verse:
      "Be of good courage, and he shall strengthen your heart, all ye that hope in the LORD.",
  },
  {
    reference: "Psalm 37:5",
    verse:
      "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
  },
  {
    reference: "Psalm 46:1",
    verse:
      "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Psalm 119:114",
    verse:
      "Thou art my hiding place and my shield: I hope in thy word.",
  },
  {
    reference: "Proverbs 3:5",
    verse:
      "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
  },
  {
    reference: "Isaiah 40:31",
    verse:
      "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
  },
  {
    reference: "Isaiah 41:10",
    verse:
      "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Habakkuk 3:18",
    verse:
      "Yet I will rejoice in the LORD, I will joy in the God of my salvation.",
  },
];

const newTestament = [
  {
    reference: "Matthew 24:13",
    verse:
      "But he that shall endure unto the end, the same shall be saved.",
  },
  {
    reference: "Luke 9:62",
    verse:
      "And Jesus said unto him, No man, having put his hand to the plough, and looking back, is fit for the kingdom of God.",
  },
  {
    reference: "Romans 5:3–4",
    verse:
      "And not only so, but we glory in tribulations also: knowing that tribulation worketh patience;\nAnd patience, experience; and experience, hope:",
  },
  {
    reference: "1 Corinthians 15:58",
    verse:
      "Therefore, my beloved brethren, be ye stedfast, unmoveable, always abounding in the work of the Lord, forasmuch as ye know that your labour is not in vain in the Lord.",
  },
  {
    reference: "Galatians 6:9",
    verse:
      "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
  },
  {
    reference: "Philippians 3:13–14",
    verse:
      "Brethren, I count not myself to have apprehended: but this one thing I do, forgetting those things which are behind, and reaching forth unto those things which are before,\nI press toward the mark for the prize of the high calling of God in Christ Jesus.",
  },
  {
    reference: "Hebrews 10:23",
    verse:
      "Let us hold fast the profession of our faith without wavering; (for he is faithful that promised;)",
  },
  {
    reference: "Hebrews 12:1–2",
    verse:
      "Wherefore seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us,\nLooking unto Jesus the author and finisher of our faith; who for the joy that was set before him endured the cross, despising the shame, and is set down at the right hand of the throne of God.",
  },
  {
    reference: "James 1:12",
    verse:
      "Blessed is the man that endureth temptation: for when he is tried, he shall receive the crown of life, which the Lord hath promised to them that love him.",
  },
  {
    reference: "Revelation 2:10",
    verse:
      "Fear none of those things which thou shalt suffer: behold, the devil shall cast some of you into prison, that ye may be tried; and ye shall have tribulation ten days: be thou faithful unto death, and I will give thee a crown of life.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="fte-video-grid">
      {videos.map((video) => (
        <a
          className="fte-video-card"
          href={`https://youtu.be/${video.id}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`Watch ${video.title} on YouTube`}
          key={video.id}
        >
          <div className="fte-video-thumbnail">
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
            />
            <span className="fte-play-icon">
              <PlayCircle size={38} />
            </span>
          </div>
          <span className="fte-video-label">{video.title}</span>
        </a>
      ))}
    </div>
  );
}

function ContactSection() {
  return (
    <section className="fte-contact-section">
      <div className="fte-section-heading">
        <span className="fte-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
        <h2>Emergency Prayer Support</h2>
      </div>

      <div className="fte-contact-headings">
        <div className="fte-contact-heading-card">
          <span className="fte-contact-icon">
            <Phone size={23} />
          </span>
          <h3>EMERGENCY PRAYER SUPPORT WhatsApp NUMBER -</h3>
          <p>WhatsApp No.</p>
        </div>

        <div className="fte-contact-heading-card">
          <span className="fte-contact-icon">
            <HeartHandshake size={23} />
          </span>
          <h3>EMERGENCY PRAYER SUPPORT WhatsApp NUMBER -</h3>
          <p>WhatsApp No.</p>
        </div>
      </div>

      <div className="fte-contact-list">
        {contacts.map((contact) => (
          <div className="fte-contact-item" key={contact.number}>
            <span className="fte-contact-number">
              <Phone size={17} />
              {contact.number}
            </span>

            <div className="fte-contact-actions">
              <a href={`tel:${contact.tel}`}>
                <Phone size={15} />
                Call
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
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
    </section>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="fte-bible-section">
      <div className="fte-section-heading">
        <span className="fte-eyebrow">STRENGTHEN YOUR FAITH</span>
        <h2>20 Important Bible Verses About Faith and Endurance (KJV)</h2>
      </div>

      <div className="fte-testament-tabs">
        <button
          type="button"
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          <BookOpen size={17} />
          Old Testament – 10 Bible Verses
        </button>

        <button
          type="button"
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          <BookOpen size={17} />
          New Testament – 10 Bible Verses
        </button>
      </div>

      <div className="fte-verses-grid">
        {verses.map((item, index) => (
          <article className="fte-verse-card" key={item.reference}>
            <span className="fte-verse-number">
              {activeTestament === "old" ? index + 1 : index + 11}
            </span>

            <div>
              <h3>{item.reference}</h3>
              <p>“{item.verse}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function FaithTillEndPage() {
  return (
    <main className="fte-page">
      <section className="fte-hero">
        <div className="fte-hero-decoration fte-decoration-one" />
        <div className="fte-hero-decoration fte-decoration-two" />
        <div className="fte-hero-decoration fte-decoration-three" />

        <div className="fte-container fte-hero-content">
          <span className="fte-hero-label">PRAYER TOWER</span>

          <h1>FAITH TILL END</h1>

          <div className="fte-hero-line" />

          <h2>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>

          <p>Remain Faithful to Jesus Christ Until the End</p>
        </div>
      </section>

      <div className="fte-container">
        <section className="fte-video-section">
          <div className="fte-video-row">
            <div className="fte-video-side">
              <VideoGrid videos={videoGroups[0]} />
            </div>

            <div className="fte-video-content">
              <p>
                The Christian life is a journey of faith that requires
                patience, endurance, obedience and complete dependence upon
                God. Receiving Jesus Christ as Lord and Saviour is the
                beginning of this journey. Throughout our lives, we are called
                to continue trusting Him, following His Word and remaining
                faithful even when we face difficulties, disappointments,
                temptations and trials.
              </p>

              <p>
                There may be seasons when prayers seem unanswered,
                circumstances become painful or our faith is tested. We may
                experience sickness, family problems, financial struggles,
                persecution, loneliness or unexpected losses. During such
                times, we must remember that God remains faithful. Our
                circumstances may change, but His promises and love do not
                fail.
              </p>

              <p>
                The Bible encourages believers to run the race of faith with
                patience and endurance. We are not called to give up whenever
                difficulties arise. Instead, we must keep our eyes upon Jesus
                Christ, who is the author and finisher of our faith. Through
                His grace, we can receive strength to continue walking with
                Him.
              </p>
            </div>
          </div>

          <div className="fte-video-row fte-video-row-reverse">
            <div className="fte-video-content">
              <p>
                Dear friend, do not give up your faith because of temporary
                troubles. Your journey may not always be easy, but you can
                continue with the strength and grace of God. Keep praying,
                keep believing, keep obeying God's Word and keep following
                Jesus Christ.
              </p>

              <p>
                At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
                we desire to encourage believers to remain steadfast in their
                faith, grow in spiritual maturity and finish their journey
                with hope in Jesus Christ.
              </p>
            </div>

            <div className="fte-video-side">
              <VideoGrid videos={videoGroups[1]} />
            </div>
          </div>
        </section>

        <section className="fte-steps-section">
          <div className="fte-section-heading">
            <span className="fte-eyebrow">A LIFE OF STEADFAST FAITH</span>
            <h2>How Can We Remain Faithful Until the End?</h2>
          </div>

          <div className="fte-steps-grid">
            {faithSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article className="fte-step-card" key={step.title}>
                  <span className="fte-step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="fte-step-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <ContactSection />

        <BibleVerses />
      </div>
    </main>
  );
}
import { useState } from "react";
import {
  BookOpen,
  Cross,
  Heart,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sprout,
  Crown,
  ArrowRight,
} from "lucide-react";

import "../../styles/pages/prayerTower/SalvationPage.css";

const contacts = [
  { number: "+918754054789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+919677486631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+918124013328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+918754685724", tel: "+918754685724", whatsapp: "918754685724" },
];

const videoGroups = [
  [
    { id: "ugOIL5YgNQg", title: "Salvation Video 1" },
    { id: "EAu4DMR0jS4", title: "Salvation Video 2" },
    { id: "zEYQMkRaOzw", title: "Salvation Video 3" },
    { id: "e2EMMgX04Lk", title: "Salvation Video 4" },
  ],
  [
    { id: "fGYwop2Ye7g", title: "Salvation Video 5" },
    { id: "LwH5-GLAyf0", title: "Salvation Video 6" },
    { id: "pn_-pAIPxFA", title: "Salvation Video 7" },
    { id: "GuPLsGzotx0", title: "Salvation Video 8" },
  ],
];

const salvationAreas = [
  {
    icon: Cross,
    title: "For Salvation",
    text: "Understand repentance, forgiveness of sins, the sacrifice of Jesus Christ, receiving Him as Lord and Saviour, and the promise of eternal life.",
  },
  {
    icon: Sprout,
    title: "For Spiritual Growth",
    text: "Develop a daily relationship with God through prayer, Bible reading, obedience, wisdom, understanding and the guidance of the Holy Spirit.",
  },
  {
    icon: Crown,
    title: "Faith Till End",
    text: "Learn to remain faithful to Jesus Christ with patience, endurance, courage and hope throughout life's journey, looking forward to the crown of life promised by God.",
  },
];

const oldTestament = [
  {
    reference: "Isaiah 1:18",
    verse:
      "Come now, and let us reason together, saith the LORD: though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
  },
  {
    reference: "Isaiah 43:25",
    verse:
      "I, even I, am he that blotteth out thy transgressions for mine own sake, and will not remember thy sins.",
  },
  {
    reference: "Isaiah 45:22",
    verse:
      "Look unto me, and be ye saved, all the ends of the earth: for I am God, and there is none else.",
  },
  {
    reference: "Isaiah 53:5",
    verse:
      "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.",
  },
  {
    reference: "Isaiah 55:6–7",
    verse:
      "Seek ye the LORD while he may be found, call ye upon him while he is near:\nLet the wicked forsake his way, and the unrighteous man his thoughts: and let him return unto the LORD, and he will have mercy upon him; and to our God, for he will abundantly pardon.",
  },
  {
    reference: "Ezekiel 18:21",
    verse:
      "But if the wicked will turn from all his sins that he hath committed, and keep all my statutes, and do that which is lawful and right, he shall surely live, he shall not die.",
  },
  {
    reference: "Ezekiel 18:32",
    verse:
      "For I have no pleasure in the death of him that dieth, saith the Lord GOD: wherefore turn yourselves, and live ye.",
  },
  {
    reference: "Joel 2:13",
    verse:
      "And rend your heart, and not your garments, and turn unto the LORD your God: for he is gracious and merciful, slow to anger, and of great kindness, and repenteth him of the evil.",
  },
  {
    reference: "Micah 7:18",
    verse:
      "Who is a God like unto thee, that pardoneth iniquity, and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because he delighteth in mercy.",
  },
  {
    reference: "Habakkuk 2:4",
    verse:
      "Behold, his soul which is lifted up is not upright in him: but the just shall live by his faith.",
  },
];

const newTestament = [
  {
    reference: "John 1:12",
    verse:
      "But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:",
  },
  {
    reference: "John 3:16",
    verse:
      "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "John 3:17",
    verse:
      "For God sent not his Son into the world to condemn the world; but that the world through him might be saved.",
  },
  {
    reference: "John 14:6",
    verse:
      "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
  },
  {
    reference: "Acts 2:38",
    verse:
      "Then Peter said unto them, Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost.",
  },
  {
    reference: "Acts 4:12",
    verse:
      "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.",
  },
  {
    reference: "Romans 3:23–24",
    verse:
      "For all have sinned, and come short of the glory of God;\nBeing justified freely by his grace through the redemption that is in Christ Jesus:",
  },
  {
    reference: "Romans 6:23",
    verse:
      "For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.",
  },
  {
    reference: "Ephesians 2:8–9",
    verse:
      "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:\nNot of works, lest any man should boast.",
  },
  {
    reference: "1 John 1:9",
    verse:
      "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="sal-video-grid">
      {videos.map((video, index) => (
        <a
          className="sal-video-card"
          href={`https://youtu.be/${video.id}`}
          target="_blank"
          rel="noreferrer"
          key={video.id}
          aria-label={`Watch ${video.title} on YouTube`}
        >
          <div className="sal-video-thumbnail">
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
            />
            <span className="sal-play-icon">
              <PlayCircle size={38} />
            </span>
          </div>
          <span className="sal-video-label">{video.title}</span>
        </a>
      ))}
    </div>
  );
}

function ContactSection() {
  return (
    <section className="sal-contact-section">
      <div className="sal-section-heading">
        <span className="sal-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
        <h2>Connect With Our Prayer Support</h2>
        <p>
          Reach out to INTERNATIONAL PRAYER LINE – GOD’S FAMILY for prayer
          support.
        </p>
      </div>

      <div className="sal-contact-panels">
        <div className="sal-contact-panel">
          <div className="sal-contact-icon">
            <HeartHandshake size={25} />
          </div>
          <h3>MIRACLE PRAYER SUPPORT -</h3>
          <p>WhatsApp No.</p>
        </div>

        <div className="sal-contact-panel">
          <div className="sal-contact-icon">
            <Heart size={25} />
          </div>
          <h3>HEALING PRAYER SUPPORT -</h3>
          <p>WhatsApp No.</p>
        </div>
      </div>

      <div className="sal-contact-list">
        {contacts.map((contact) => (
          <div className="sal-contact-item" key={contact.number}>
            <span className="sal-contact-number">
              <Phone size={17} />
              {contact.number}
            </span>
            <div className="sal-contact-actions">
              <a href={`tel:${contact.tel}`} aria-label={`Call ${contact.number}`}>
                <Phone size={15} />
                Call
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${contact.number}`}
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
  const verses = activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="sal-bible-section">
      <div className="sal-section-heading">
        <span className="sal-eyebrow">GOD'S WORD GIVES HOPE</span>
        <h2>20 Important Bible Verses About Salvation (KJV)</h2>
        <p>
          Read and meditate upon these Bible verses about salvation and the
          promises of God.
        </p>
      </div>

      <div className="sal-testament-tabs">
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

      <div className="sal-verses-grid">
        {verses.map((item, index) => (
          <article className="sal-verse-card" key={item.reference}>
            <div className="sal-verse-number">
              {activeTestament === "old" ? index + 1 : index + 11}
            </div>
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

export default function SalvationPage() {
  return (
    <main className="sal-page">
      <section className="sal-hero">
        <div className="sal-hero-decoration sal-hero-decoration-one" />
        <div className="sal-hero-decoration sal-hero-decoration-two" />
        <div className="sal-container sal-hero-content">
          <span className="sal-hero-label">
            PRAYER TOWER
          </span>
          <h1>SALVATION</h1>
          <div className="sal-hero-line" />
          <h2>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>
          <p className="sal-hero-motto">
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE AND FAMILIES
            OF THE WORLD.
          </p>
          <p className="sal-hero-subtitle">
            Receive the Gift of Salvation Through Jesus Christ
          </p>
        </div>
      </section>

      <div className="sal-container">
        <section className="sal-intro-section">
          <div className="sal-intro-icon">
            <Cross size={32} />
          </div>
          <div className="sal-intro-copy">
            <span className="sal-eyebrow">THE GIFT OF GOD'S LOVE</span>
            <h2>Receive the Gift of Salvation Through Jesus Christ</h2>
            <p>
              Salvation is the greatest gift of love that God has offered to
              humanity through His Son, Jesus Christ. It is the wonderful
              opportunity to receive forgiveness of sins, reconciliation with
              God, a new life in Christ and the promise of eternal life. No
              human being can earn salvation through wealth, good works,
              religious activities or personal achievements. Salvation is
              received by God's grace through faith in Jesus Christ.
            </p>
            <p>
              The Bible teaches that all people have sinned and need the
              forgiveness and mercy of God. Sin separates humanity from God,
              but the love of God made a way for us to be reconciled to Him.
              Jesus Christ came into this world, gave His life on the cross for
              our sins, was buried and rose again. Through His precious blood,
              we can receive forgiveness and become children of God.
            </p>
            <p>
              Salvation begins when we recognise our sins, sincerely repent,
              turn away from our sinful ways and place our faith in Jesus
              Christ as our Lord and Saviour. True repentance is more than
              feeling sorry; it involves a change of heart and a willingness to
              follow God's ways. When we receive Christ, we begin a new
              spiritual journey in which the Holy Spirit helps us grow in
              faith, wisdom, obedience and holiness.
            </p>
            <p>
              However, accepting Jesus Christ is not the end of our spiritual
              journey. We must continue growing in the knowledge of God's Word,
              developing a life of prayer, practising love and forgiveness,
              resisting temptation and becoming more like Christ. We are called
              to remain faithful to the Lord throughout our lives, trusting His
              grace and persevering through difficulties.
            </p>
            <p>
              At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>, our
              desire is to encourage people to know Jesus Christ personally,
              understand the message of salvation, grow spiritually and remain
              steadfast in their faith until the end. We welcome everyone who
              desires prayer, biblical guidance and spiritual encouragement.
            </p>
          </div>
        </section>

        <section className="sal-areas-section">
          <div className="sal-section-heading">
            <span className="sal-eyebrow">A JOURNEY OF FAITH</span>
            <h2>Three Important Areas of Salvation</h2>
          </div>
          <div className="sal-areas-grid">
            {salvationAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <article className="sal-area-card" key={area.title}>
                  <span className="sal-area-number">0{index + 1}</span>
                  <div className="sal-area-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="sal-invitation-section">
          <div className="sal-invitation-heading">
            <div className="sal-invitation-icon">
              <HeartHandshake size={30} />
            </div>
            <div>
              <span className="sal-eyebrow">A NEW BEGINNING IN CHRIST</span>
              <h2>An Invitation to Receive Jesus Christ</h2>
            </div>
          </div>
          <div className="sal-invitation-copy">
            <p>
              Dear friend, perhaps you have made many mistakes in life, or
              perhaps you are carrying guilt, shame, fear or regret because of
              your past. Remember that God's love is greater than your
              failures. Jesus Christ came to save sinners and offers forgiveness
              and a new beginning to everyone who sincerely comes to Him.
            </p>
            <p>
              Do not postpone your decision to seek God. Open your heart to
              Jesus Christ, repent of your sins, believe in His death and
              resurrection, and begin walking with Him. Allow the Word of God
              to guide your decisions and transform your life.
            </p>
            <p>
              May every person who visits this website come to know the saving
              love of Jesus Christ, grow in His grace and remain faithful to Him
              until the end.
            </p>
          </div>
        </section>

       <section className="sal-video-section">
  {/* First group: Videos left, original page content right */}
  <div className="sal-video-row">
    <div className="sal-video-side">
      <VideoGrid videos={videoGroups[0]} />
    </div>

    <div className="sal-video-content">
      <p>
        Salvation begins when we recognise our sins, sincerely repent,
        turn away from our sinful ways and place our faith in Jesus
        Christ as our Lord and Saviour. True repentance is more than
        feeling sorry; it involves a change of heart and a willingness
        to follow God's ways. When we receive Christ, we begin a new
        spiritual journey in which the Holy Spirit helps us grow in
        faith, wisdom, obedience and holiness.
      </p>

      <p>
        However, accepting Jesus Christ is not the end of our spiritual
        journey. We must continue growing in the knowledge of God's Word,
        developing a life of prayer, practising love and forgiveness,
        resisting temptation and becoming more like Christ. We are called
        to remain faithful to the Lord throughout our lives, trusting His
        grace and persevering through difficulties.
      </p>
    </div>
  </div>

  {/* Second group: Original page content left, videos right */}
  <div className="sal-video-row sal-video-row-reverse">
    <div className="sal-video-content">
      <p>
        At <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>,
        our desire is to encourage people to know Jesus Christ personally,
        understand the message of salvation, grow spiritually and remain
        steadfast in their faith until the end. We welcome everyone who
        desires prayer, biblical guidance and spiritual encouragement.
      </p>

      <p>
        Dear friend, perhaps you have made many mistakes in life, or
        perhaps you are carrying guilt, shame, fear or regret because
        of your past. Remember that God's love is greater than your
        failures. Jesus Christ came to save sinners and offers forgiveness
        and a new beginning to everyone who sincerely comes to Him.
      </p>

      <p>
        Do not postpone your decision to seek God. Open your heart to
        Jesus Christ, repent of your sins, believe in His death and
        resurrection, and begin walking with Him. Allow the Word of God
        to guide your decisions and transform your life.
      </p>

      <p>
        May every person who visits this website come to know the saving
        love of Jesus Christ, grow in His grace and remain faithful to Him
        until the end.
      </p>
    </div>

    <div className="sal-video-side">
      <VideoGrid videos={videoGroups[1]} />
    </div>
  </div>
</section>

        <ContactSection />

        <BibleVerses />

        <section className="sal-final-note">
          <div className="sal-final-icon">
            <ShieldCheck size={30} />
          </div>
          <h2>Remain Faithful to Jesus Christ</h2>
          <p>
            May every person who visits this website come to know the saving
            love of Jesus Christ, grow in His grace and remain faithful to Him
            until the end.
          </p>
          <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
        </section>
      </div>
    </main>
  );
}
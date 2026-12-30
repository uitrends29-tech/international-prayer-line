
import { useState } from "react";
import {
  HeartHandshake,
  BookOpen,
  ShieldCheck,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  Heart,
  LifeBuoy,
  ExternalLink,
} from "lucide-react";
import "../../styles/pages/deliverance/DeliveranceFromLonelinessPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "JPr4sQKRe0A",
  "FTKJZFge8c8",
  "d8VtOcsOBcE",
  "UvndXuuuQ1U",
];

const secondVideos = [
  "tejpnmCndAs",
  "ft0XF4IXPko",
  "yOJZ8-PgzJY",
  "9Rc8tSOcFaQ",
];

const oldTestament = [
  {
    reference: "Deuteronomy 31:6",
    text: "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
  },
  {
    reference: "Joshua 1:9",
    text: "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
  },
  {
    reference: "Psalm 23:4",
    text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  },
  {
    reference: "Psalm 27:10",
    text: "When my father and my mother forsake me, then the LORD will take me up.",
  },
  {
    reference: "Psalm 34:17-18",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.\nThe LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  },
  {
    reference: "Psalm 40:1-2",
    text: "I waited patiently for the LORD; and he inclined unto me, and heard my cry.\nHe brought me up also out of an horrible pit, out of the miry clay, and set my feet upon a rock, and established my goings.",
  },
  {
    reference: "Psalm 42:11",
    text: "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God.",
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
    reference: "Psalm 68:5-6",
    text: "A father of the fatherless, and a judge of the widows, is God in his holy habitation.\nGod setteth the solitary in families: he bringeth out those which are bound with chains: but the rebellious dwell in a dry land.",
  },
 
];

const newTestament = [
     {
    reference: "Psalm 139:7-10",
    text: "Whither shall I go from thy spirit? or whither shall I flee from thy presence?\nIf I ascend up into heaven, thou art there: if I make my bed in hell, behold, thou art there.\nIf I take the wings of the morning, and dwell in the uttermost parts of the sea;\nEven there shall thy hand lead me, and thy right hand shall hold me.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Isaiah 43:1-2",
    text: "But now thus saith the LORD that created thee, O Jacob, and he that formed thee, O Israel, Fear not: for I have redeemed thee, I have called thee by thy name; thou art mine.\nWhen thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee.",
  },
  {
    reference: "Matthew 11:28",
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "John 10:10",
    text: "The thief cometh not, but for to steal, and to kill, and to destroy: I am come that they might have life, and that they might have it more abundantly.",
  },
  {
    reference: "John 14:18",
    text: "I will not leave you comfortless: I will come to you.",
  },
  {
    reference: "Romans 8:38-39",
    text: "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,\nNor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
  },
  {
    reference: "2 Corinthians 1:3-4",
    text: "Blessed be God, even the Father of our Lord Jesus Christ, the Father of mercies, and the God of all comfort;\nWho comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble, by the comfort wherewith we ourselves are comforted of God.",
  },
  {
    reference: "Philippians 4:6-7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "1 Peter 5:7",
    text: "Casting all your care upon him; for he careth for you.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="lonely-video-grid">
      {videos.map((video, index) => (
        <a
          className="lonely-video"
          href={`https://www.youtube.com/watch?v=${video}`}
          target="_blank"
          rel="noreferrer"
          key={video}
          aria-label={`Open YouTube video ${index + 1}`}
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}`}
            title={`YouTube video ${index + 1}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <span className="lonely-video-open">
            <PlayCircle size={17} /> Watch on YouTube
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="lonely-contact-numbers">
      {contacts.map((number) => (
        <div className="lonely-contact-number" key={number}>
          <strong>{number}</strong>
          <div className="lonely-contact-actions">
            <a href={`tel:${number}`}>
              <Phone size={15} /> Call
            </a>
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function BibleVerses() {
  const [activeTestament, setActiveTestament] = useState("old");
  const verses = activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="lonely-section lonely-bible-section">
      <div className="lonely-section-heading">
        <span className="lonely-kicker">KING JAMES VERSION (KJV)</span>
        <h2>
          20 HOLY BIBLE VERSES REGARDING LONELINESS, HOPE, COMFORT,
          DELIVERANCE AND THE PRECIOUSNESS OF LIFE
        </h2>
      </div>

      <div className="lonely-testament-tabs">
        <button
          type="button"
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          Old Testament
        </button>
        <button
          type="button"
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          New Testament
        </button>
      </div>

      <div className="lonely-verses-grid">
        {verses.map((verse, index) => (
          <article className="lonely-verse-card" key={verse.reference}>
            <span className="lonely-verse-number">
              {activeTestament === "old" ? index + 1 : index + 11}.
            </span>
            <h3>{verse.reference}</h3>
            <p>{verse.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function DeliveranceFromLonelinessPage() {
  return (
    <main className="lonely-page">
      <section className="lonely-hero">
        <div className="lonely-hero-shape lonely-shape-one" />
        <div className="lonely-hero-shape lonely-shape-two" />
        <div className="lonely-hero-content">
          <span className="lonely-kicker">DELIVERANCE</span>
          <span className="lonely-submenu">FROM LONELINESS AND SUICIDAL SPIRIT</span>
          <p className="lonely-ministry-name">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </p>
          <h1>YOU ARE NOT ALONE! GOD LOVES YOU, YOUR LIFE IS PRECIOUS!</h1>
          <p>
            The Almighty GOD created every human being with love, purpose and
            dignity. Every life is precious in His sight. No matter how painful
            your circumstances may be, how deep your sorrow may be, or how
            lonely your journey may feel, GOD has not forgotten you. His
            everlasting love, mercy and compassion are always available to
            those who seek Him.
          </p>
        </div>
      </section>

      <section className="lonely-section lonely-intro-section">
        <div className="lonely-section-heading">
          <span className="lonely-icon-circle"><HeartHandshake /></span>
          <h2>DELIVERANCE FROM LONELINESS, REJECTION AND ABANDONMENT</h2>
        </div>

        <div className="lonely-copy">
          <p>
            Loneliness is one of the deepest emotional sufferings experienced
            by many people in today's society. Some people are surrounded by
            family members, relatives, friends and colleagues, yet they feel
            completely alone within their hearts.
          </p>
          <p>
            Many suffer silently because nobody understands their pain. Some
            are rejected by their own families, neglected by their loved ones,
            betrayed by friends, abandoned by their partners or separated from
            the people they love. Some experience loneliness because of
            poverty, disability, old age, widowhood, unemployment, family
            conflicts and unexpected circumstances.
          </p>
          <p>
            There are people who cry secretly at night, remembering their
            painful past and wondering whether anybody truly cares about them.
            Some feel unwanted, unaccepted, unimportant and forgotten by
            society.
          </p>
          <p>
            Dear beloved brothers and sisters, please remember that even when
            the whole world forsakes you, the LORD ALMIGHTY will never stop
            loving you. He knows your name, understands your pain, sees your
            tears and cares about every burden you carry.
          </p>
          <p>
            The LORD JESUS CHRIST is able to comfort the broken-hearted,
            restore hope, strengthen the discouraged and lead you towards a
            new beginning. You are valuable, you are loved, and your life has a
            purpose.
          </p>
        </div>
      </section>

      <section className="lonely-section lonely-suicidal-section">
        <div className="lonely-section-heading">
          <span className="lonely-icon-circle"><Heart /></span>
          <h2>DELIVERANCE FROM SUICIDAL THOUGHTS, DESPAIR AND HOPELESSNESS</h2>
        </div>

        <div className="lonely-copy">
          <p>
            Some people experience unbearable emotional suffering, depression,
            extreme loneliness, fear, anxiety, family problems, financial
            crises, relationship failures and painful personal circumstances.
            When these difficulties become overwhelming, some may begin to
            experience thoughts of ending their lives.
          </p>
          <p>
            Some feel that death is the only way to escape their suffering.
            Some believe that nobody needs them, nobody loves them and there
            is no hope for tomorrow.
          </p>
        </div>

        <div className="lonely-please-card">
          <strong>BUT PLEASE, DO NOT GIVE UP ON YOUR LIFE!</strong>
        </div>

        <div className="lonely-copy">
          <p>
            Your present circumstances do not determine your future. Your
            painful experiences do not define your worth. Your failures do not
            mean that your life is meaningless. There is hope beyond your
            present suffering.
          </p>
          <p>
            The Almighty GOD is the GOD of hope, comfort, restoration and new
            beginnings. He can strengthen you during your darkest moments and
            guide you towards a better tomorrow. There is no shame in seeking
            help, sharing your feelings or receiving professional mental-health
            treatment.
          </p>
          <p>
            Having suicidal thoughts does not mean that you are possessed by
            an evil spirit. These thoughts can arise from serious emotional
            and mental-health difficulties and deserve immediate,
            compassionate attention. We encourage you to seek prayer,
            counselling and appropriate medical care.
          </p>
        </div>
      </section>

      {/* <section className="lonely-urgent-support" aria-label="Urgent mental health support">
        <div className="lonely-urgent-icon"><LifeBuoy /></div>
        <div>
          <h2>IMMEDIATE SUPPORT IS AVAILABLE</h2>
          <p>
            If you are thinking about ending your life, feel you may harm
            yourself, or cannot keep yourself safe, please do not stay alone.
            Tell someone you trust, seek urgent professional help, or go to
            the nearest hospital.
          </p>
          <div className="lonely-urgent-actions">
            <a href="tel:14416">
              <Phone size={17} /> Tele-MANAS: 14416
            </a>
            <a href="tel:112">
              <Phone size={17} /> Emergency: 112
            </a>
          </div>
          <small>
            Tele-MANAS is a free, confidential, 24-hour mental-health support
            service in India. For immediate danger, call 112.
          </small>
        </div>
      </section> */}

      <section className="lonely-section lonely-comfort-section">
        <div className="lonely-section-heading">
          <span className="lonely-icon-circle"><HandHeart /></span>
          <h2>DIVINE COMFORT, HOPE AND A NEW BEGINNING THROUGH JESUS CHRIST</h2>
        </div>
        <div className="lonely-copy">
          <p>
            The LORD JESUS CHRIST came into this world to give life, salvation,
            forgiveness, peace and everlasting hope. He never rejected the
            broken-hearted, suffering, rejected or neglected people. He
            welcomed the weary, comforted the sorrowful and showed compassion
            towards those who were suffering.
          </p>
          <p>
            Through faith in JESUS CHRIST, the Word of GOD, earnest prayer and
            the loving fellowship of believers, you can find spiritual
            encouragement, renewed hope and strength to face life's challenges.
          </p>
        </div>

        <div className="lonely-reminder">
          <ShieldCheck />
          <strong>
            Remember: You are not a burden. You are not forgotten. Your life
            is precious before GOD.
          </strong>
        </div>
      </section>

      <section className="lonely-contact-section">
        <div className="lonely-contact-heading">
          <span className="lonely-icon-circle"><HeartHandshake /></span>
          <h2>CONTACT INTERNATIONAL PRAYER LINE – GOD’S FAMILY</h2>
          <h3>WE ARE HERE TO PRAY WITH YOU AND STAND BESIDE YOU!</h3>
        </div>

        <div className="lonely-copy">
          <p>
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY warmly invites every
            lonely, rejected, neglected, discouraged, broken-hearted and
            suffering person to contact us for prayer and spiritual
            encouragement.
          </p>
          <p>
            We conduct individual prayers, family prayers, online prayer
            meetings and special fasting prayers, seeking the infinite grace,
            mercy, comfort and divine intervention of the LORD ALMIGHTY.
          </p>
          <p>
            You may share your personal struggles and prayer requests with us.
            We will pray for your comfort, peace, spiritual strength,
            restoration and hope through the precious name of our LORD JESUS
            CHRIST.
          </p>
          <p>
            Please do not suffer in silence. Reach out to someone you trust,
            speak openly about your feelings and allow others to support you.
          </p>
        </div>

        <div className="lonely-life-message">
          YOUR LIFE IS PRECIOUS! YOUR FUTURE MATTERS! THERE IS HOPE!
        </div>

        <p className="lonely-blessing">
          May the infinite love of GOD surround you, the peace of our LORD
          JESUS CHRIST strengthens you, and the comfort of the HOLY SPIRIT
          encourage you every day.
        </p>

        <div className="lonely-contact-card">
          <h3>SUBMIT YOUR EMERGENCY PRAYER REQUEST -</h3>
          <p>WhatsApp No.</p>
          <ContactNumbers />
          
        </div>
      </section>

      <section className="lonely-video-section">
        <div className="lonely-video-copy">
          <span className="lonely-kicker">INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
          <h2>YOU ARE NOT ALONE! GOD LOVES YOU, YOUR LIFE IS PRECIOUS!</h2>
          <p>
            Loneliness is one of the deepest emotional sufferings experienced
            by many people in today's society. Some people are surrounded by
            family members, relatives, friends and colleagues, yet they feel
            completely alone within their hearts.
          </p>
          <p>
            The LORD JESUS CHRIST is able to comfort the broken-hearted,
            restore hope, strengthen the discouraged and lead you towards a
            new beginning. You are valuable, you are loved, and your life has a
            purpose.
          </p>
        </div>
        <VideoGrid videos={firstVideos} />
      </section>

      <section className="lonely-video-section lonely-video-reverse">
        <VideoGrid videos={secondVideos} />
        <div className="lonely-video-copy">
          <span className="lonely-kicker">INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
          <h2>DIVINE COMFORT, HOPE AND A NEW BEGINNING THROUGH JESUS CHRIST</h2>
          <p>
            The LORD JESUS CHRIST came into this world to give life, salvation,
            forgiveness, peace and everlasting hope. He never rejected the
            broken-hearted, suffering, rejected or neglected people. He
            welcomed the weary, comforted the sorrowful and showed compassion
            towards those who were suffering.
          </p>
          <p>
            Through faith in JESUS CHRIST, the Word of GOD, earnest prayer and
            the loving fellowship of believers, you can find spiritual
            encouragement, renewed hope and strength to face life's challenges.
          </p>
          <p>
            Please do not suffer in silence. Reach out to someone you trust,
            speak openly about your feelings and allow others to support you.
          </p>
        </div>
      </section>

      <BibleVerses />

     
    </main>
  );
}

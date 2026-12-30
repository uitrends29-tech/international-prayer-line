
import React, { useState } from "react";
import {
  HeartPulse,
  HeartHandshake,
  Phone,
  MessageCircle,
  BookOpen,
  ChevronRight,
  Activity,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";

import "../../styles/pages/healing/PhysicalHealingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const videosLeft = [
  "hT8puwMsAso",
  "k0P6c5uSCws",
  "z9muDjlAtCk",
  "G4iIVxWbHmM",
];

const videosRight = [
  "ZupmaV1XO-M",
  "kw8X1Ot-S-g",
  "-dSFKLU914o",
  "5rYmc9dB0R8",
];

const oldTestament = [
  {
    reference: "Exodus 15:26",
    verse:
      "And said, If thou wilt diligently hearken to the voice of the LORD thy God, and wilt do that which is right in his sight, and wilt give ear to his commandments, and keep all his statutes, I will put none of these diseases upon thee, which I have brought upon the Egyptians: for I am the LORD that healeth thee.",
  },
  {
    reference: "Deuteronomy 7:15",
    verse:
      "And the LORD will take away from thee all sickness, and will put none of the evil diseases of Egypt, which thou knowest, upon thee; but will lay them upon all them that hate thee.",
  },
  {
    reference: "Psalm 30:2",
    verse: "O LORD my God, I cried unto thee, and thou hast healed me.",
  },
  {
    reference: "Psalm 41:3",
    verse:
      "The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.",
  },
  {
    reference: "Psalm 91:16",
    verse:
      "With long life will I satisfy him, and shew him my salvation.",
  },
  {
    reference: "Psalm 103:2–3",
    verse:
      "Bless the LORD, O my soul, and forget not all his benefits:\nWho forgiveth all thine iniquities; who healeth all thy diseases;",
  },
  {
    reference: "Psalm 107:19–20",
    verse:
      "Then they cry unto the LORD in their trouble, and he saveth them out of their distresses.\nHe sent his word, and healed them, and delivered them from their destructions.",
  },
  {
    reference: "Psalm 147:3",
    verse:
      "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "Isaiah 40:29",
    verse:
      "He giveth power to the faint; and to them that have no might he increaseth strength.",
  },
  {
    reference: "Jeremiah 30:17",
    verse:
      "For I will restore health unto thee, and I will heal thee of thy wounds, saith the LORD; because they called thee an Outcast, saying, This is Zion, whom no man seeketh after.",
  },
];

const newTestament = [
  {
    reference: "Matthew 8:3",
    verse:
      "And Jesus put forth his hand, and touched him, saying, I will; be thou clean. And immediately his leprosy was cleansed.",
  },
  {
    reference: "Matthew 9:35",
    verse:
      "And Jesus went about all the cities and villages, teaching in their synagogues, and preaching the gospel of the kingdom, and healing every sickness and every disease among the people.",
  },
  {
    reference: "Matthew 14:14",
    verse:
      "And Jesus went forth, and saw a great multitude, and was moved with compassion toward them, and he healed their sick.",
  },
  {
    reference: "Mark 5:34",
    verse:
      "And he said unto her, Daughter, thy faith hath made thee whole; go in peace, and be whole of thy plague.",
  },
  {
    reference: "Luke 6:19",
    verse:
      "And the whole multitude sought to touch him: for there went virtue out of him, and healed them all.",
  },
  {
    reference: "Acts 3:16",
    verse:
      "And his name through faith in his name hath made this man strong, whom ye see and know: yea, the faith which is by him hath given him this perfect soundness in the presence of you all.",
  },
  {
    reference: "Acts 10:38",
    verse:
      "How God anointed Jesus of Nazareth with the Holy Ghost and with power: who went about doing good, and healing all that were oppressed of the devil; for God was with him.",
  },
  {
    reference: "Romans 8:11",
    verse:
      "But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you.",
  },
  {
    reference: "James 5:14",
    verse:
      "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord:",
  },
  {
    reference: "3 John 1:2",
    verse:
      "Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.",
  },
];

const conditions = [
  "Fever, infections and common illnesses.",
  "Heart, kidney, liver and lung diseases.",
  "Cancer and other serious medical conditions.",
  "Diabetes, blood pressure and other chronic illnesses.",
  "Bone, joint, muscle and nerve-related problems.",
  "Physical weakness, pain and mobility difficulties.",
  "Accidents, injuries and disabilities.",
  "Bedridden and elderly people who need special care.",
  "People undergoing medical treatment, surgery or recovery.",
];

function VideoGrid({ videos }) {
  return (
    <div className="ph-video-grid">
      {videos.map((video, index) => (
        <div className="ph-video-card" key={video}>
          <iframe
            src={`https://www.youtube.com/embed/${video}`}
            title={`Physical healing ministry video ${index + 1}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="ph-contact-numbers">
      <p className="ph-contact-label">WhatsApp No.</p>

      <div className="ph-number-grid">
        {contacts.map((number) => (
          <div className="ph-number-card" key={number}>
            <span>{number.replace("+91", "+91 ")}</span>

            <div className="ph-number-actions">
              <a href={`tel:${number}`} aria-label={`Call ${number}`}>
                <Phone size={16} />
                Call
              </a>

              <a
                href={`https://wa.me/${number.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${number}`}
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BiblePromises() {
  const [activeTestament, setActiveTestament] = useState("old");

  const verses =
    activeTestament === "old" ? oldTestament : newTestament;

  return (
    <section className="ph-section ph-bible-section">
      <div className="ph-section-heading">
        <span className="ph-eyebrow">GOD'S WORD</span>
        <h2>BIBLE PROMISES FOR PHYSICAL HEALING</h2>
        <p>
          Find encouragement, strength and hope through the promises
          of God's Word.
        </p>
      </div>

      <div className="ph-testament-tabs">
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

      <div className="ph-verse-grid">
        {verses.map((item, index) => (
          <article className="ph-verse-card" key={item.reference}>
            <div className="ph-verse-number">
              {String(index + 1).padStart(2, "0")}
            </div>
            <h3>{item.reference}</h3>
            <p>{item.verse}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function PhysicalHealingPage() {
  return (
    <div className="ph-page">
      <section className="ph-hero">
        <div className="ph-hero-decoration ph-hero-decoration-one" />
        <div className="ph-hero-decoration ph-hero-decoration-two" />

        <div className="ph-container ph-hero-content">
          <span className="ph-eyebrow">HEALING – MENU</span>

          <h1>PHYSICAL HEALING</h1>

          <h2>
            DIVINE HEALING – PRAYER FOR SICKNESS, WEAKNESS AND
            PHYSICAL INFIRMITIES
          </h2>

          <div className="ph-hero-icon">
            <HeartPulse size={42} strokeWidth={1.5} />
          </div>
        </div>
      </section>

      <main className="ph-container">
        <section className="ph-intro ph-section">
          <div className="ph-intro-icon">
            <HeartHandshake size={34} />
          </div>

          <div>
            <p>
              Good health is one of the precious blessings of life.
              When sickness, pain or long illness enters our lives,
              even simple daily activities can become difficult.
              Some people face sudden illness, while others live with
              chronic diseases, disabilities, physical weakness or
              serious medical conditions.
            </p>

            <p>
              GOD’S FAMILY remembers every person who is suffering
              physically. We believe that Jesus Christ is compassionate
              and full of mercy. During His earthly ministry, He cared
              for the sick, healed the afflicted and brought hope to
              those who were suffering.
            </p>
          </div>
        </section>

        <section className="ph-section ph-conditions-section">
          <div className="ph-section-heading">
            <span className="ph-eyebrow">OUR MINISTRY</span>
            <h2>OUR PHYSICAL HEALING MINISTRY</h2>
            <p>
              Our Physical Healing Ministry is dedicated to praying
              for people suffering from:
            </p>
          </div>

          <div className="ph-condition-grid">
            {conditions.map((condition, index) => (
              <article className="ph-condition-card" key={condition}>
                <span className="ph-condition-icon">
                  {index === 0 ? (
                    <Activity size={23} />
                  ) : index === 1 || index === 2 ? (
                    <HeartPulse size={23} />
                  ) : index === 7 || index === 8 ? (
                    <Stethoscope size={23} />
                  ) : (
                    <ShieldCheck size={23} />
                  )}
                </span>
                <span>{condition}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="ph-section ph-support-section">
          <div className="ph-section-heading">
            <span className="ph-eyebrow">PRAYER AND ENCOURAGEMENT</span>
            <h2>OUR PRAYER SUPPORT FOR THE SICK</h2>
          </div>

          <div className="ph-support-content">
            <p>
              We believe that no person should feel neglected or
              forgotten during sickness and suffering. We encourage
              everyone facing physical difficulties to approach God
              in prayer and receive encouragement through His Word.
            </p>

            <p>
              We pray for strength during treatment, comfort during
              pain, courage during medical decisions and peace during
              uncertain situations. We also pray for doctors, nurses,
              medical professionals and caregivers, asking God to
              grant them wisdom, compassion and skill in their service.
            </p>

            <p>
              Dear brothers and sisters, if you are sick, do not lose
              hope. Please seek appropriate medical attention, follow
              the guidance of qualified healthcare professionals and
              receive support from your family and loved ones. Prayer
              and medical treatment can work together.
            </p>

            <p>
              We cannot guarantee a particular healing outcome, but
              we will stand with you in prayer, trusting in God's
              compassion and asking Him to provide strength and comfort.
            </p>

            <p className="ph-highlight-paragraph">
              GOD’S FAMILY welcomes your prayer requests for physical
              healing. We would be privileged to pray with you and
              your family.
            </p>
          </div>
        </section>

        <section className="ph-section ph-video-section">
          <div className="ph-section-heading">
            <span className="ph-eyebrow">WATCH AND BE ENCOURAGED</span>
            <h2>PRAYER AND HEALING VIDEOS</h2>
          </div>

          <div className="ph-video-layout">
            <div className="ph-video-side">
              <VideoGrid videos={videosLeft} />
            </div>

            <div className="ph-video-message">
              <HeartPulse size={38} />
              <h3>PHYSICAL HEALING</h3>
              <p>
                GOD’S FAMILY remembers every person experiencing
                sickness, pain, weakness and physical suffering.
                We invite you to join us in prayer and seek comfort,
                encouragement and strength through God's Word.
              </p>
            </div>
          </div>

          <div className="ph-video-layout ph-video-layout-reverse">
            <div className="ph-video-message">
              <HeartHandshake size={38} />
              <h3>PRAYER SUPPORT FOR THE SICK</h3>
              <p>
                We welcome your prayer requests and would be privileged
                to pray with you and your family during difficult times.
              </p>
            </div>

            <div className="ph-video-side">
              <VideoGrid videos={videosRight} />
            </div>
          </div>
        </section>

        <BiblePromises />

        <section className="ph-section ph-prayer-section">
          <div className="ph-prayer-card">
            <div className="ph-prayer-icon">
              <HeartHandshake size={36} />
            </div>

            <span className="ph-eyebrow">A PRAYER FROM THE HEART</span>

            <h2>OUR HEARTFELT PRAYER FOR PHYSICAL HEALING</h2>

            <div className="ph-prayer-text">
              <p>
                Heavenly Father, our loving and compassionate God,
                we come before You in the precious name of Jesus Christ.
              </p>

              <p>
                Lord, we pray for every person suffering from sickness,
                disease, physical pain, weakness and infirmities. You
                know their condition and understand their suffering.
                Please draw near to them and fill their hearts with
                courage and hope.
              </p>

              <p>
                Father, we ask for Your healing mercy upon those who
                are sick. Strengthen their bodies, comfort them in
                their pain and sustain them during treatment and
                recovery. Guide the hands and minds of doctors,
                nurses and medical professionals. Give wisdom to
                caregivers and provide strength to families who are
                looking after their loved ones.
              </p>

              <p>
                Remember those who are bedridden, elderly, disabled
                or unable to care for themselves. May they receive
                loving attention, dignity and proper support.
              </p>

              <p>
                Lord, let no suffering person feel forgotten. May
                Your presence bring peace, Your Word give encouragement
                and Your grace sustain them every day.
              </p>

              <p>
                In the mighty name of our Lord Jesus Christ, we pray.
                Amen.
              </p>
            </div>
          </div>
        </section>

        <section className="ph-contact-section">
          <div className="ph-contact-heading">
            <span className="ph-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
            <h2>NEED PRAYER HELP -</h2>
            <h3>PRAYER HELPLINE NUMBER -</h3>
          </div>

          <ContactNumbers />
        </section>

        <div className="ph-back-link">
          <a href="/healing">
            <ChevronRight size={17} />
            Back to Healing
          </a>
        </div>
      </main>
    </div>
  );
}

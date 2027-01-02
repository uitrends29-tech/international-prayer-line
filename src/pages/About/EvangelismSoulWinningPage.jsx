import { useState } from "react";
import {
  BookOpen,
  Cross,
  Globe2,
  HeartHandshake,
  MessageCircle,
  Phone,
  Send,
  Users,
  MapPin,
  BookText,
  MonitorPlay,
  HandHeart,
  Sprout,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import "../../styles/pages/about/EvangelismSoulWinningPage.css";
import SEO from "../../components/common/SEO";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "Y7L-fZbafTg",
  "y9tkHOVzTV8",
  "5IugtVwyEFo",
  "A9_ENw_zXQQ",
];

const secondVideos = [
  "u4w1-_fwtzc",
  "vSgZZZcDnSY",
  "AdZRMbaiz3E",
  "q0sntlMan-A",
];

const activities = [
  {
    icon: MapPin,
    title: "Village and Rural Outreach",
    description: "Sharing the Gospel in villages, rural areas and communities.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Evangelism",
    description:
      "Meeting people and sharing the message of Christ with kindness and respect.",
  },
  {
    icon: BookText,
    title: "Gospel Literature",
    description:
      "Distributing Christian tracts and literature to help people learn about Jesus.",
  },
  {
    icon: MonitorPlay,
    title: "Social Media Evangelism",
    description:
      "Sharing Bible messages, testimonies, prayers and Gospel teachings through digital platforms.",
  },
  {
    icon: Globe2,
    title: "Online Evangelism",
    description: "Reaching people through online meetings and communication.",
  },
  {
    icon: Cross,
    title: "Prayer and Gospel Meetings",
    description: "Praying with people and proclaiming the Word of God.",
  },
  {
    icon: MessageCircle,
    title: "Follow-Up",
    description:
      "Encouraging those who receive the Gospel to continue in prayer, Bible reading and fellowship.",
  },
  {
    icon: Sprout,
    title: "Guidance for New Believers",
    description:
      "Encouraging believers to understand baptism, Christian living and spiritual growth.",
  },
];

const oldTestamentVerses = [
  {
    reference: "Psalm 96:3",
    verse: "Declare his glory among the heathen, his wonders among all people.",
  },
  {
    reference: "Psalm 105:1",
    verse:
      "O give thanks unto the LORD; call upon his name: make known his deeds among the people.",
  },
  {
    reference: "Proverbs 11:30",
    verse:
      "The fruit of the righteous is a tree of life; and he that winneth souls is wise.",
  },
  {
    reference: "Isaiah 6:8",
    verse:
      "Also I heard the voice of the Lord, saying, Whom shall I send, and who will go for us? Then said I, Here am I; send me.",
  },
  {
    reference: "Isaiah 40:9",
    verse:
      "O Zion, that bringest good tidings, get thee up into the high mountain; O Jerusalem, that bringest good tidings, lift up thy voice with strength; lift it up, be not afraid; say unto the cities of Judah, Behold your God!",
  },
  {
    reference: "Isaiah 52:7",
    verse:
      "How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace; that bringeth good tidings of good, that publisheth salvation; that saith unto Zion, Thy God reigneth!",
  },
  {
    reference: "Isaiah 55:11",
    verse:
      "So shall my word be that goeth forth out of my mouth: it shall not return unto me void, but it shall accomplish that which I please, and it shall prosper in the thing whereto I sent it.",
  },
  {
    reference: "Jonah 3:2",
    verse:
      "Arise, go unto Nineveh, that great city, and preach unto it the preaching that I bid thee.",
  },
  {
    reference: "Habakkuk 2:14",
    verse:
      "For the earth shall be filled with the knowledge of the glory of the LORD, as the waters cover the sea.",
  },
  {
    reference: "Zechariah 8:23",
    verse:
      "Thus saith the LORD of hosts; In those days it shall come to pass, that ten men shall take hold out of all languages of the nations, even shall take hold of the skirt of him that is a Jew, saying, We will go with you: for we have heard that God is with you.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 9:37–38",
    verse:
      "Then saith he unto his disciples, The harvest truly is plenteous, but the labourers are few; Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
  },
  {
    reference: "Matthew 28:19–20",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Mark 16:15",
    verse:
      "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "Luke 19:10",
    verse:
      "For the Son of man is come to seek and to save that which was lost.",
  },
  {
    reference: "John 3:16",
    verse:
      "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "Acts 1:8",
    verse:
      "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "Acts 4:12",
    verse:
      "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.",
  },
  {
    reference: "Romans 10:13",
    verse: "For whosoever shall call upon the name of the Lord shall be saved.",
  },
  {
    reference: "Romans 10:15",
    verse:
      "And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!",
  },
  {
    reference: "2 Timothy 4:2",
    verse:
      "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="evangelism-section-heading">
      {eyebrow && <span className="evangelism-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="evangelism-heading-line" />
    </div>
  );
}

function PrayerContactGroup({ title, icon: Icon }) {
  return (
    <div className="evangelism-contact-card">
      <div className="evangelism-contact-card-heading">
        <span className="evangelism-contact-icon">
          <Icon size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <span className="evangelism-contact-label">WhatsApp No.</span>

      <div className="evangelism-number-list">
        {phoneNumbers.map((number) => (
          <a key={number} href={`https://wa.me/${number.replace("+", "")}`}>
            <MessageCircle size={15} />
            {number}
          </a>
        ))}
      </div>
    </div>
  );
}

function VideoGallery({ videos, title, subtitle }) {
  return (
    <section className="evangelism-video-section">
      <div className="evangelism-video-heading">
        <span className="evangelism-video-icon">
          <MonitorPlay size={22} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="evangelism-video-grid">
        {videos.map((video, index) => (
          <div className="evangelism-video-card" key={video}>
            <div className="evangelism-video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${video}`}
                title={`Evangelism and Soul Winning Video ${index + 1}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function VideoContentSection({
  videos,
  title,
  subtitle,
  contentTitle,
  contentEyebrow,
  paragraphs,
  reverse = false,
  icon: Icon = HeartHandshake,
}) {
  return (
    <section
      className={`evangelism-feature-row ${
        reverse ? "evangelism-feature-row-reverse" : ""
      }`}
    >
      <div className="evangelism-feature-video">
        <VideoGallery videos={videos} title={title} subtitle={subtitle} />
      </div>

      <div className="evangelism-feature-content">
        <div className="evangelism-feature-icon">
          <Icon size={27} />
        </div>

        <span className="evangelism-eyebrow">{contentEyebrow}</span>

        <h2>{contentTitle}</h2>

        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <div className="evangelism-feature-decoration">
          <Cross size={20} />
          <span />
          <Sparkles size={18} />
        </div>
      </div>
    </section>
  );
}

function BibleVerseSection() {
  const [activeTestament, setActiveTestament] = useState("oldTestament");

  const verses =
    activeTestament === "oldTestament"
      ? oldTestamentVerses
      : newTestamentVerses;

  return (
    <section className="evangelism-bible-section">
      <SectionHeading
        eyebrow="GOD'S WORD FOR OUR MISSION"
        title="20 Important Bible Verses"
        description="Evangelism and Soul Winning"
      />

      <div className="evangelism-bible-tabs">
        <button
          type="button"
          className={activeTestament === "oldTestament" ? "active" : ""}
          onClick={() => setActiveTestament("oldTestament")}
        >
          Old Testament
          <span>10 KJV Verses</span>
        </button>

        <button
          type="button"
          className={activeTestament === "newTestament" ? "active" : ""}
          onClick={() => setActiveTestament("newTestament")}
        >
          New Testament
          <span>10 KJV Verses</span>
        </button>
      </div>

      <div className="evangelism-verses-grid">
        {verses.map((item, index) => (
          <article className="evangelism-verse-card" key={item.reference}>
            <div className="evangelism-verse-number">
              {activeTestament === "oldTestament" ? index + 1 : index + 11}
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

export default function EvangelismSoulWinningPage() {
  return (
    <>
      <SEO
        title="International Prayer Tower"
        description="Connect with International Prayer Line – God's Family through our International Prayer Tower. Share your prayer requests and join us in prayer for healing, peace, protection, family blessings and God's guidance."
        path="/prayer-tower/online-prayer-tower"
      />
      <main className="evangelism-page">
        {/* HERO */}
        <section className="evangelism-hero">
          <div className="evangelism-hero-decoration evangelism-hero-decoration-one" />
          <div className="evangelism-hero-decoration evangelism-hero-decoration-two" />

          <div className="evangelism-container evangelism-hero-content">
            <div className="evangelism-hero-icon">
              <Cross size={29} />
            </div>

            <span className="evangelism-hero-label">
              INTERNATIONAL PRAYER LINE – GOD’S FAMILY
            </span>

            <h1>Evangelism and Soul Winning</h1>

            <p>
              Proclaiming the Good News of Jesus Christ and Leading People to
              the Way of Salvation.
            </p>

            <div className="evangelism-hero-bottom">
              <span>
                <Globe2 size={16} /> Sharing the Gospel
              </span>
              <span>
                <HeartHandshake size={16} /> Reaching Every Soul
              </span>
            </div>
          </div>
        </section>

        <div className="evangelism-container">
          {/* INTRODUCTION */}
          <section className="evangelism-intro-section">
            <div className="evangelism-intro-side">
              <div className="evangelism-intro-symbol">
                <BookOpen size={34} />
              </div>
              <span>THE GREAT COMMISSION</span>
              <h3>Sharing His Love. Proclaiming His Word.</h3>
              <div className="evangelism-intro-decoration">
                <Cross size={24} />
                <span />
                <Sparkles size={20} />
              </div>
            </div>

            <div className="evangelism-intro-content">
              <span className="evangelism-eyebrow">OUR MINISTRY</span>
              <h2>OUR HEARTFELT EVANGELISM AND SOUL WINNING MINISTRY</h2>

              <p>
                Welcome to the Evangelism and Soul Winning Ministry of{" "}
                <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>.
              </p>

              <p>
                The Gospel of Jesus Christ is the greatest message of hope,
                love, forgiveness and eternal life that the world needs to hear.
                Every human soul is precious to God, and our Lord Jesus Christ
                came into the world to seek and save the lost.
              </p>

              <p>
                Our heartfelt desire is to share the Good News with people from
                every nation, community and background. We believe that
                evangelism is not merely an activity but a divine responsibility
                entrusted to every believer who has received the grace of Jesus
                Christ.
              </p>

              <p>
                Through village outreach, personal evangelism, Gospel literature
                distribution, social media, online communication, prayer
                meetings and Christian gatherings, we desire to make the message
                of salvation known to as many people as possible.
              </p>

              <p>
                We seek to share the Gospel with love, humility, patience and
                respect. We do not wish to force anyone to believe; rather, we
                desire to explain the truth of God's Word and invite every
                person to consider the saving grace of Jesus Christ.
              </p>
            </div>
          </section>

          {/* PRAYER CONTACT NUMBERS */}
          <section className="evangelism-contact-groups">
            <PrayerContactGroup
              title="PRAYER LINE PHONE NUMBER -"
              icon={Phone}
            />
            <PrayerContactGroup
              title="PRAYER LINE WhatsApp NUMBER –"
              icon={MessageCircle}
            />
          </section>

          <VideoContentSection
            videos={firstVideos}
            title="Evangelism and Soul Winning Videos"
            subtitle="Watch and share the message of the Gospel."
            contentEyebrow="THE HEART OF OUR MISSION"
            contentTitle="WHY IS SOUL WINNING IMPORTANT?"
            icon={HeartHandshake}
            paragraphs={[
              "The Bible teaches that all people need salvation and that Jesus Christ is the way to the Father. Sin separates humanity from God, but through the death and resurrection of Jesus Christ, forgiveness and reconciliation are offered to everyone who believes in Him.",
              "Our desire is to see people turn away from sin, receive Jesus Christ as their personal Lord and Saviour, and begin a new life through faith in Him.",
            ]}
          />

          {/* EVANGELISM ACTIVITIES */}
          <section className="evangelism-activities-section">
            <SectionHeading
              eyebrow="SERVING WITH LOVE AND PURPOSE"
              title="OUR EVANGELISM ACTIVITIES"
            />

            <div className="evangelism-activities-grid">
              {activities.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <article
                    className="evangelism-activity-card"
                    key={activity.title}
                  >
                    <div className="evangelism-activity-top">
                      <span className="evangelism-activity-icon">
                        <Icon size={23} />
                      </span>
                      <span className="evangelism-activity-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* HELPLINE CONTACTS */}
          <section className="evangelism-contact-groups evangelism-contact-groups-second">
            <PrayerContactGroup
              title="PRAYER HELPLINE CONTACT NUMBER -"
              icon={Phone}
            />
            <PrayerContactGroup
              title="WHATSAPP NUMBER FOR HEALING -"
              icon={HeartHandshake}
            />
          </section>

          {/* FIRST VIDEO GALLERY */}

          <VideoContentSection
            videos={secondVideos}
            title="More Evangelism and Soul Winning Videos"
            subtitle="More messages, teachings and Gospel encouragement."
            contentEyebrow="YOU ARE WELCOME"
            contentTitle="OUR HEARTFELT INVITATION"
            icon={Send}
            reverse
            paragraphs={[
              "Dear friend, if you have not yet received Jesus Christ as your Lord and Saviour, we lovingly invite you to seek Him with a sincere heart. You are welcome to contact us for prayer and biblical encouragement.",
              "We also invite pastors, evangelists, churches, prayer partners and Christian believers to join hands with us in sharing the Gospel. Let us work together so that more people may hear the message of God's love and salvation.",
            ]}
          />

          <div className="evangelism-invitation-highlight">
            <HeartHandshake size={23} />
            <strong>
              Our prayer is that every person may have an opportunity to hear
              the Gospel, know Jesus Christ and receive the gift of eternal
              life.
            </strong>
          </div>

          {/* SECOND VIDEO GALLERY */}
          {/* <VideoGallery
          videos={secondVideos}
          title="More Evangelism and Soul Winning Videos"
          subtitle="More messages, teachings and Gospel encouragement."
        /> */}

          {/* BIBLE VERSES */}
          <BibleVerseSection />

          {/* FINAL CONTACT STRIP */}
          <section className="evangelism-final-contact">
            <div className="evangelism-final-contact-icon">
              <Users size={27} />
            </div>

            <div>
              <h2>Let Us Pray and Share the Good News Together</h2>
              <p>
                You are welcome to contact us for prayer and biblical
                encouragement.
              </p>
            </div>

            <a
              href="#evangelism-contact"
              onClick={(event) => {
                event.preventDefault();
                document
                  .querySelector(".evangelism-contact-groups")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              Contact Us <ArrowRight size={17} />
            </a>
          </section>
        </div>
      </main>
    </>
  );
}

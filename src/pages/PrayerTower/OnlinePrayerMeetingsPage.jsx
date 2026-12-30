
import { useState } from "react";
import {
  BookOpen,
  HeartHandshake,
  MessageCircle,
  Phone,
  CalendarDays,
  Clock,
  Users,
  Cross,
  HandHeart,
  Video,
  ArrowRight,
  Globe2,
  Church,
} from "lucide-react";

import "../../styles/pages/prayerTower/OnlinePrayerMeetingsPage.css";

const contacts = [
  { number: "+918754054789", tel: "+918754054789", whatsapp: "918754054789" },
  { number: "+919677486631", tel: "+919677486631", whatsapp: "919677486631" },
  { number: "+918124013328", tel: "+918124013328", whatsapp: "918124013328" },
  { number: "+918754685724", tel: "+918754685724", whatsapp: "918754685724" },
];

const firstVideos = [
  "F9PpSNYzJQI",
  "1kjXpWfpWaw",
  "NQPWm4HuXbQ",
  "M-i705ZanxY",
];

const secondVideos = [
  "zV_UQTOmpKE",
  "009QMjpgQWY",
  "rz-jT4kkgh0",
  "olbW6kHtbGE",
];

const dailyMeetings = [
  { day: "Every day", meeting: "Morning Prayer", time: "04:00 AM – 06:00 AM" },
  { day: "Every day", meeting: "Afternoon Prayer", time: "12:00 PM – 01:00 PM" },
  { day: "Every day", meeting: "Night Prayer", time: "08:00 PM – 10:00 PM" },
];

const fastingMeetings = [
  { day: "Every Tuesday", meeting: "Fasting Prayer", time: "12:00 PM – 02:00 PM" },
  { day: "Every Thursday", meeting: "Fasting Prayer", time: "12:00 PM – 02:00 PM" },
  { day: "Every Friday", meeting: "Fasting Prayer", time: "12:00 PM – 02:00 PM" },
];

const oldTestamentVerses = [
  {
    reference: "2 Chronicles 7:14",
    verse: "If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land.",
  },
  {
    reference: "Psalm 27:4",
    verse: "One thing have I desired of the LORD, that will I seek after; that I may dwell in the house of the LORD all the days of my life, to behold the beauty of the LORD, and to enquire in his temple.",
  },
  {
    reference: "Psalm 34:3",
    verse: "O magnify the LORD with me, and let us exalt his name together.",
  },
  {
    reference: "Psalm 55:17",
    verse: "Evening, and morning, and at noon, will I pray, and cry aloud: and he shall hear my voice.",
  },
  {
    reference: "Psalm 66:4",
    verse: "All the earth shall worship thee, and shall sing unto thee; they shall sing to thy name. Selah.",
  },
  {
    reference: "Psalm 95:6",
    verse: "O come, let us worship and bow down: let us kneel before the LORD our maker.",
  },
  {
    reference: "Psalm 100:4",
    verse: "Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.",
  },
  {
    reference: "Psalm 122:1",
    verse: "I was glad when they said unto me, Let us go into the house of the LORD.",
  },
  {
    reference: "Isaiah 56:7",
    verse: "Even them will I bring to my holy mountain, and make them joyful in my house of prayer: their burnt offerings and their sacrifices shall be accepted upon mine altar; for mine house shall be called an house of prayer for all people.",
  },
  {
    reference: "Zechariah 8:21",
    verse: "And the inhabitants of one city shall go to another, saying, Let us go speedily to pray before the LORD, and to seek the LORD of hosts: I will go also.",
  },
];

const newTestamentVerses = [
  {
    reference: "Matthew 18:20",
    verse: "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Acts 1:14",
    verse: "These all continued with one accord in prayer and supplication, with the women, and Mary the mother of Jesus, and with his brethren.",
  },
  {
    reference: "Acts 2:42",
    verse: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Acts 4:31",
    verse: "And when they had prayed, the place was shaken where they were assembled together; and they were all filled with the Holy Ghost, and they spake the word of God with boldness.",
  },
  {
    reference: "Romans 12:12",
    verse: "Rejoicing in hope; patient in tribulation; continuing instant in prayer;",
  },
  {
    reference: "1 Corinthians 14:26",
    verse: "How is it then, brethren? when ye come together, every one of you hath a psalm, hath a doctrine, hath a tongue, hath a revelation, hath an interpretation. Let all things be done unto edifying.",
  },
  {
    reference: "Ephesians 5:19",
    verse: "Speaking to yourselves in psalms and hymns and spiritual songs, singing and making melody in your heart to the Lord;",
  },
  {
    reference: "Colossians 3:16",
    verse: "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "Hebrews 10:24–25",
    verse: "And let us consider one another to provoke unto love and to good works:\nNot forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "1 Thessalonians 5:17–18",
    verse: "Pray without ceasing.\nIn every thing give thanks: for this is the will of God in Christ Jesus concerning you.",
  },
];

const meetingPurposes = [
  "Encourage believers to develop a regular life of prayer.",
  "Unite people and families in prayer and Christian fellowship.",
  "Worship and praise Almighty God.",
  "Read, study and meditate upon the Holy Bible.",
  "Pray for sick people and those experiencing difficult circumstances.",
  "Pray for peace, unity and restoration in families.",
  "Encourage people to grow spiritually through the Word of God.",
  "Pray for the salvation of souls and the spread of the Gospel.",
  "Strengthen new believers through fellowship and biblical teaching.",
  "Encourage participants to pray for churches, communities and nations.",
];

function VideoGrid({ videos }) {
  return (
    <div className="opm-video-grid">
      {videos.map((videoId, index) => (
        <a
          className="opm-video-card"
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          key={videoId}
          aria-label={`Watch online prayer meeting video ${index + 1}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={`Online prayer meeting video ${index + 1}`}
          />
          <span className="opm-video-play">
            <Video size={25} />
          </span>
        </a>
      ))}
    </div>
  );
}

function VideoContentRow({ videos, children, reverse = false }) {
  return (
    <div className={`opm-video-content-row ${reverse ? "opm-reverse" : ""}`}>
      <div className="opm-video-column">
        <VideoGrid videos={videos} />
      </div>
      <div className="opm-content-column">{children}</div>
    </div>
  );
}

function MeetingSchedule({ title, subtitle, meetings, icon: Icon }) {
  return (
    <div className="opm-schedule-card">
      <div className="opm-schedule-heading">
        <div className="opm-schedule-icon">
          <Icon size={23} />
        </div>
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      <div className="opm-table-wrap">
        <table className="opm-schedule-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Prayer Meeting</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {meetings.map((meeting, index) => (
              <tr key={`${meeting.day}-${index}`}>
                <td>{meeting.day}</td>
                <td>{meeting.meeting}</td>
                <td>{meeting.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ContactSection() {
  return (
    <section className="opm-contact-section" id="online-meeting-contact">
      <div className="opm-section-heading">
        <span className="opm-eyebrow">CONNECT WITH OUR PRAYER MINISTRY</span>
        <h2>ONLINE PRAYER CONTACT</h2>
      </div>

      <div className="opm-contact-topics">
        <div className="opm-contact-topic">
          <Cross size={23} />
          <h3>DELIVERANCE PRAYER FOR WITCHCRAFT -</h3>
        </div>
        <div className="opm-contact-topic">
          <HandHeart size={23} />
          <h3>PRAYER FOR GIFT OF CHILD -</h3>
        </div>
      </div>

      <div className="opm-contact-grid">
        {contacts.map((contact) => (
          <div className="opm-contact-card" key={contact.number}>
            <div className="opm-contact-icon">
              <Phone size={20} />
            </div>
            <strong>{contact.number}</strong>
            <span>WhatsApp No.</span>
            <div className="opm-contact-actions">
              <a href={`tel:${contact.tel}`}>
                <Phone size={16} /> Call
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> WhatsApp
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
    activeTestament === "old" ? oldTestamentVerses : newTestamentVerses;

  return (
    <section className="opm-bible-section">
      <div className="opm-section-heading">
        <span className="opm-eyebrow">GROWING TOGETHER IN GOD'S WORD</span>
        <h2>20 IMPORTANT BIBLE VERSES – ONLINE PRAYER MEETINGS</h2>
      </div>

      <div className="opm-testament-tabs">
        <button
          className={activeTestament === "old" ? "active" : ""}
          onClick={() => setActiveTestament("old")}
        >
          <BookOpen size={18} />
          Old Testament
          <span>10 Verses</span>
        </button>

        <button
          className={activeTestament === "new" ? "active" : ""}
          onClick={() => setActiveTestament("new")}
        >
          <BookOpen size={18} />
          New Testament
          <span>10 Verses</span>
        </button>
      </div>

      <div className="opm-verses-grid">
        {verses.map((item, index) => (
          <article className="opm-verse-card" key={item.reference}>
            <div className="opm-verse-number">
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

export default function OnlinePrayerMeetingsPage() {
  return (
    <main className="opm-page">
      <section className="opm-hero">
        <div className="opm-hero-decoration opm-decoration-one" />
        <div className="opm-hero-decoration opm-decoration-two" />

        <div className="opm-hero-content">
          <span className="opm-hero-label">
            <Users size={17} /> PRAYER TOWER
          </span>
          <h1>WELCOME TO OUR ONLINE PRAYER MEETINGS -</h1>
          <p>
            United in Prayer, Worship and Fellowship Through the Name of Jesus
            Christ.
          </p>
        </div>
      </section>

      <section className="opm-welcome opm-container">
        <div className="opm-welcome-icon">
          <HeartHandshake size={34} />
        </div>

        <div>
          <span className="opm-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>
          <h2>WELCOME TO OUR ONLINE PRAYER MEETINGS</h2>

          <p>
            Welcome to the Online Prayer Meetings of{" "}
            <strong>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</strong>.
          </p>

          <p>
            Prayer is a powerful expression of our faith and dependence upon
            Almighty God. When believers come together to pray, worship and
            study the Word of God, they encourage one another and strengthen
            their spiritual lives.
          </p>

          <p>
            Our Online Prayer Meetings are organised with the desire to bring
            individuals and families from different places together in
            Christian fellowship. Through digital communication platforms such
            as Zoom and Google Meet, we seek to create opportunities for
            believers to pray together, listen to the Word of God and encourage
            one another in faith.
          </p>

          <p>
            Whether you are living in a village, town, city or another country,
            you are warmly invited to participate in our online prayer
            fellowship.
          </p>
        </div>
      </section>

      <section className="opm-purpose-section opm-container">
        <div className="opm-section-heading">
          <span className="opm-eyebrow">UNITED IN FAITH AND FELLOWSHIP</span>
          <h2>PURPOSE OF OUR ONLINE PRAYER MEETINGS</h2>
          <p>Our online meetings are intended to:</p>
        </div>

        <div className="opm-purpose-grid">
          {meetingPurposes.map((purpose, index) => (
            <article className="opm-purpose-card" key={purpose}>
              <span className="opm-purpose-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="opm-purpose-icon">
                <HeartHandshake size={21} />
              </div>
              <p>{purpose}</p>
            </article>
          ))}
        </div>
      </section>

      <VideoContentRow videos={firstVideos}>
        <span className="opm-eyebrow">JOIN OUR ONLINE FELLOWSHIP</span>
        <h2>HOW TO PARTICIPATE</h2>

        <p>
          Our online prayer meetings may be conducted through{" "}
          <strong>Zoom or Google Meet</strong>.
        </p>

        <p>
          If you wish to participate, kindly contact our ministry through the
          telephone or WhatsApp numbers listed on the Contact Us page. You may
          request information about upcoming meetings, timings and joining
          links.
        </p>

        <p>
          Please follow the meeting guidelines, join respectfully and allow
          others an opportunity to participate. We encourage everyone to
          maintain a spirit of love, peace, unity and mutual respect.
        </p>

        <div className="opm-platform-note">
          <Video size={22} />
          <span>Online meetings through Zoom and Google Meet.</span>
        </div>
      </VideoContentRow>

      <VideoContentRow videos={secondVideos} reverse>
        <span className="opm-eyebrow">AN INVITATION TO EVERY FAMILY</span>
        <h2>AN INVITATION TO EVERY FAMILY</h2>

        <p>
          Dear brothers and sisters, we warmly invite you and your family to
          join our online prayer fellowship.
        </p>

        <p>
          Let us come together with humble hearts, pray for one another and
          encourage each other through God's Word. Our greatest desire is not
          simply to conduct meetings but to help people grow in their
          relationship with Jesus Christ.
        </p>

        <div className="opm-invitation-highlight">
          <Globe2 size={24} />
          <strong>
            WHEREVER YOU ARE, YOU CAN JOIN US IN PRAYER. LET US UNITE OUR HEARTS
            BEFORE GOD!
          </strong>
        </div>

        <a className="opm-prayer-link" href="#online-meeting-contact">
          Contact Our Ministry <ArrowRight size={18} />
        </a>
      </VideoContentRow>

      <section className="opm-schedule-section">
        <div className="opm-schedule-container">
          <div className="opm-section-heading">
            <span className="opm-eyebrow">COME TOGETHER IN PRAYER</span>
            <h2>GOOGLE MEET ONLINE PRAYER MEETING SCHEDULE</h2>
            <p>
              We warmly invite you to participate in our regular online prayer
              meetings.
            </p>
          </div>

          <MeetingSchedule
            title="DAILY PRAYER MEETINGS"
            meetings={dailyMeetings}
            icon={Clock}
          />

          <div className="opm-section-heading opm-fasting-heading">
            <h2>GOOGLE MEET ONLINE FASTING PRAYER SCHEDULE</h2>
          </div>

          <MeetingSchedule
            title="SPECIAL FASTING PRAYER MEETINGS"
            meetings={fastingMeetings}
            icon={CalendarDays}
          />

          <p className="opm-ist-note">
            <strong>Note:</strong> All meeting times are Indian Standard Time
            (IST).
          </p>

          <div className="opm-important-note">
            <span>IMPORTANT NOTE:</span>
            Kindly contact us in advance to receive the appropriate Google Meet
            or Zoom meeting link. Meeting links and access details may be shared
            according to the scheduled programmes.
          </div>
        </div>
      </section>

      <ContactSection />

      <BibleVerses />

      <section className="opm-closing-section">
        <div className="opm-closing-inner">
          <div className="opm-closing-icon">
            <Church size={30} />
          </div>
          <span className="opm-eyebrow">UNITED IN PRAYER AND FELLOWSHIP</span>
          <h2>LET US UNITE OUR HEARTS BEFORE GOD!</h2>
          <p>
            United in Prayer, Worship and Fellowship Through the Name of Jesus
            Christ.
          </p>
        </div>
      </section>
    </main>
  );
}

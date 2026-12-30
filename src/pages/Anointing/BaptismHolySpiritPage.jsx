
import {
  BookOpen,
  Cross,
  HeartHandshake,
  Phone,
  MessageCircle,
  Flame,
  CheckCircle2,
  HandHeart,
} from "lucide-react";

import "../../styles/pages/anointing/BaptismHolySpiritPage.css";

const firstVideos = [
  "AWVIWlCkSF8",
  "If-ldrb9SzE",
  "idyNrrc_Z-A",
  "EHIVY3lEnNI",
];

const secondVideos = [
  "ID-2ibPiThQ",
  "ufD9l8ZTqjk",
  "h63rxDP_gJE",
  "I_DnVHD9XuQ",
];

const reasons = [
  "To grow deeper in our relationship with God.",
  "To receive courage and boldness to share the Gospel.",
  "To become stronger in prayer and faith.",
  "To understand and follow the Word of God.",
  "To overcome temptation and grow in holiness.",
  "To serve the Church and others with spiritual gifts.",
  "To bear the fruit of the Holy Spirit in daily life.",
  "To become faithful witnesses of Jesus Christ.",
];

const seekingSteps = [
  {
    title: "Believe in Jesus Christ:",
    description:
      "Place your faith in the Lord Jesus and accept Him as your Saviour.",
  },
  {
    title: "Pray with a Sincere Heart:",
    description:
      "Ask the Heavenly Father for the work and fullness of the Holy Spirit in your life.",
  },
  {
    title: "Repent and Obey God:",
    description:
      "Turn away from sin and seek to live according to the Word of God.",
  },
  {
    title: "Study the Scriptures:",
    description:
      "Learn about the Holy Spirit through the teachings of Jesus and the book of Acts.",
  },
  {
    title: "Remain Open to God's Work:",
    description:
      "Do not imitate others or force spiritual experiences. Seek God's work with humility, faith and sincerity.",
  },
];

const oldTestament = [
  {
    reference: "Numbers 11:29",
    verse:
      "And Moses said unto him, Enviest thou for my sake? would God that all the LORD'S people were prophets, and that the LORD would put his spirit upon them!",
  },
  {
    reference: "Isaiah 32:15",
    verse:
      "Until the spirit be poured upon us from on high, and the wilderness be a fruitful field, and the fruitful field be counted for a forest.",
  },
  {
    reference: "Isaiah 44:3",
    verse:
      "For I will pour water upon him that is thirsty, and floods upon the dry ground: I will pour my spirit upon thy seed, and my blessing upon thine offspring:",
  },
  {
    reference: "Ezekiel 36:26",
    verse:
      "A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh.",
  },
  {
    reference: "Ezekiel 36:27",
    verse:
      "And I will put my spirit within you, and cause you to walk in my statutes, and ye shall keep my judgments, and do them.",
  },
  {
    reference: "Joel 2:28",
    verse:
      "And it shall come to pass afterward, that I will pour out my spirit upon all flesh; and your sons and your daughters shall prophesy, your old men shall dream dreams, your young men shall see visions:",
  },
  {
    reference: "Joel 2:29",
    verse:
      "And also upon the servants and upon the handmaids in those days will I pour out my spirit.",
  },
  {
    reference: "Zechariah 4:6",
    verse:
      "Then he answered and spake unto me, saying, This is the word of the LORD unto Zerubbabel, saying, Not by might, nor by power, but by my spirit, saith the LORD of hosts.",
  },
  {
    reference: "Isaiah 59:21",
    verse:
      "As for me, this is my covenant with them, saith the LORD; My spirit that is upon thee, and my words which I have put in thy mouth, shall not depart out of thy mouth, nor out of the mouth of thy seed, nor out of the mouth of thy seed's seed, saith the LORD, from henceforth and for ever.",
  },
  {
    reference: "Ezekiel 37:14",
    verse:
      "And shall put my spirit in you, and ye shall live, and I shall place you in your own land: then shall ye know that I the LORD have spoken it, and performed it, saith the LORD.",
  },
];

const newTestament = [
  {
    reference: "Matthew 3:11",
    verse:
      "I indeed baptize you with water unto repentance: but he that cometh after me is mightier than I, whose shoes I am not worthy to bear: he shall baptize you with the Holy Ghost, and with fire:",
  },
  {
    reference: "Luke 11:13",
    verse:
      "If ye then, being evil, know how to give good gifts unto your children: how much more shall your heavenly Father give the Holy Spirit to them that ask him?",
  },
  {
    reference: "John 7:38",
    verse:
      "He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water.",
  },
  {
    reference: "John 7:39",
    verse:
      "(But this spake he of the Spirit, which they that believe on him should receive: for the Holy Ghost was not yet given; because that Jesus was not yet glorified.)",
  },
  {
    reference: "Acts 1:5",
    verse:
      "For John truly baptized with water; but ye shall be baptized with the Holy Ghost not many days hence.",
  },
  {
    reference: "Acts 1:8",
    verse:
      "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "Acts 2:4",
    verse:
      "And they were all filled with the Holy Ghost, and began to speak with other tongues, as the Spirit gave them utterance.",
  },
  {
    reference: "Acts 2:38",
    verse:
      "Then Peter said unto them, Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost.",
  },
  {
    reference: "Acts 10:44",
    verse:
      "While Peter yet spake these words, the Holy Ghost fell on all them which heard the word.",
  },
  {
    reference: "1 Corinthians 12:13",
    verse:
      "For by one Spirit are we all baptized into one body, whether we be Jews or Gentiles, whether we be bond or free; and have been all made to drink into one Spirit.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="bhs-video-grid">
      {videos.map((video) => (
        <div className="bhs-video-card" key={video}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}`}
            title="Baptism of the Holy Spirit"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

function BibleVerseColumn({ title, verses, startNumber }) {
  return (
    <div className="bhs-scripture-column">
      <h3>{title}</h3>

      <div className="bhs-verse-list">
        {verses.map((item, index) => (
          <article className="bhs-verse-card" key={item.reference}>
            <span className="bhs-verse-number">{startNumber + index}</span>

            <div>
              <h4>{item.reference}</h4>
              <p>“{item.verse}”</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


const contacts = [
  {
    label: "Prayer Line",
    number: "+918754054789",
  },
  {
    label: "Prayer Helpline",
    number: "+919677486631",
  },
  {
    label: "Online Prayer Help",
    number: "+918124013328",
  },
  {
    label: "Prayer Support",
    number: "+918754685724",
  },
];

function ContactSection() {
  return (
    <section className="bhs-contact-section">
      <div className="bhs-contact-container">

        <div className="bhs-contact-heading">
          <span>GOD’S FAMILY</span>
          <h2>PRAYER SUPPORT CONTACTS</h2>
          <div className="bhs-contact-heading-line" />
        </div>

        <div className="bhs-contact-grid">
          {contacts.map((contact, index) => {
            const whatsappNumber = contact.number.replace("+", "");

            const formattedNumber = contact.number.replace(
              /(\+\d{2})(\d{5})(\d{5})/,
              "$1 $2 $3"
            );

            return (
              <div className="bhs-contact-card" key={contact.number}>

                <div className="bhs-contact-info">
                  <span className="bhs-contact-number">
                    0{index + 1}
                  </span>

                  <div className="bhs-contact-details">
                    <h3>{contact.label}</h3>
                    <p>{formattedNumber}</p>
                  </div>
                </div>

                <div className="bhs-contact-actions">
                  <a
                    href={`tel:${contact.number}`}
                    className="bhs-contact-call"
                    aria-label={`Call ${contact.label}`}
                  >
                    <Phone size={15} />
                    Call
                  </a>

                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bhs-contact-whatsapp"
                    aria-label={`WhatsApp ${contact.label}`}
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}



function BaptismHolySpiritPage() {
  return (
    <main className="bhs-page">
      {/* INTRODUCTION */}
      
<section className="bhs-hero">
  <div className="bhs-container">
    <span className="bhs-eyebrow">ANOINTING</span>

    <h1>BAPTISM OF THE HOLY SPIRIT</h1>

    <h2>
      THE BAPTISM OF THE HOLY SPIRIT – EMPOWERED TO LIVE AND SERVE GOD
    </h2>
  </div>
</section>

<section className="bhs-introduction-section">
  <div className="bhs-container">
    <div className="bhs-introduction-content">
      <p>
        The baptism of the Holy Spirit is an important biblical teaching
        concerning the work and power of the Holy Spirit in the lives of
        believers. Before His ascension, our Lord Jesus Christ promised
        His disciples that they would receive power when the Holy Ghost
        came upon them. This promise was fulfilled on the Day of
        Pentecost, when the disciples were filled with the Holy Spirit and
        began boldly proclaiming the Gospel.
      </p>

      <p>
        The Holy Spirit is God's gift to believers. He gives spiritual
        strength, produces godly character, empowers Christians to witness
        for Jesus Christ and equips the Church for its mission.
      </p>

      <p>
        Different Christian traditions understand certain aspects of the
        baptism of the Holy Spirit, including its timing and outward
        signs, in different ways. However, believers agree that the Holy
        Spirit is essential to Christian life and that we should seek His
        presence, work and guidance.
      </p>

      <p>
        At <strong>GOD’S FAMILY</strong>, we encourage every believer to
        study the Scriptures, pray sincerely and seek a deeper
        relationship with the Holy Spirit.
      </p>
    </div>
  </div>
</section>


      {/* FIRST VIDEO GROUP LEFT / CONTENT RIGHT */}
      <section className="bhs-video-section">
        <div className="bhs-container">
          <div className="bhs-split">
            <div className="bhs-video-side">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="bhs-content-side">
              <div className="bhs-section-heading">
                <span>
                  <BookOpen size={20} />
                </span>
                <h2>WHAT DOES THE BAPTISM OF THE HOLY SPIRIT MEAN?</h2>
              </div>

              <p>
                The baptism of the Holy Spirit refers to the work of the Holy
                Spirit by which believers are brought into the life and power of
                Christ. Acts 1:8 reminds us that the Holy Spirit empowers
                believers to become witnesses of Jesus Christ.
              </p>

              <p>
                The Day of Pentecost, recorded in Acts chapter 2, was a
                significant moment in the history of the Church. The disciples
                were gathered together when the Holy Spirit came upon them, and
                they received boldness to proclaim the mighty works of God.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND VIDEO GROUP RIGHT / CONTENT LEFT */}
      
<section className="bhs-video-section bhs-video-section-alt">
  <div className="bhs-container">
    <div className="bhs-split bhs-split-reverse">
      <div className="bhs-content-side">
        <div className="bhs-section-heading">
          <span>
            <HeartHandshake size={20} />
          </span>
          <h2>HOW CAN WE SEEK THE BAPTISM OF THE HOLY SPIRIT?</h2>
        </div>

        <div className="bhs-steps">
          {seekingSteps.map((step, index) => (
            <article className="bhs-step-card" key={step.title}>
              <span className="bhs-step-number">{index + 1}</span>
              <p>
                <strong>{step.title}</strong> {step.description}
              </p>
            </article>
          ))}
        </div>

        <p className="bhs-encouragement">
          Dear brother or sister, the Holy Spirit is not given to make us
          proud or superior to others. He empowers us to glorify Jesus
          Christ, love people, serve faithfully and live a life pleasing
          to God.
        </p>

        <p className="bhs-invitation">
          <strong>
            GOD’S FAMILY invites you to seek prayer support as you grow in
            the knowledge and experience of the Holy Spirit.
          </strong>
        </p>
      </div>

      <div className="bhs-video-side">
        <VideoGrid videos={secondVideos} />
      </div>
    </div>
  </div>
</section>

<section className="bhs-benefits-section">
  <div className="bhs-container">
    <div className="bhs-benefits-header">
      <span>
        <Flame size={23} />
      </span>
      <h2>WHY SHOULD WE SEEK THE HOLY SPIRIT?</h2>
    </div>

    <div className="bhs-benefit-grid">
      {reasons.map((reason, index) => (
        <article className="bhs-benefit-card" key={reason}>
          <span className="bhs-benefit-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="bhs-benefit-icon">
            <CheckCircle2 size={19} />
          </span>

          <p>{reason}</p>
        </article>
      ))}
    </div>
  </div>
</section>

      {/* FIRST CONTACT SECTION */}
      <ContactSection position="middle" />

      {/* BIBLE VERSES */}
      <section className="bhs-scripture-section">
        <div className="bhs-container">
          <div className="bhs-main-heading">
            <span>
              <BookOpen size={23} />
            </span>
            <h2>HOLY BIBLE VERSES – KJV</h2>
          </div>

          <div className="bhs-scripture-grid">
            <BibleVerseColumn
              title="Old Testament – 10 Verses"
              verses={oldTestament}
              startNumber={1}
            />

            <BibleVerseColumn
              title="New Testament – 10 Verses"
              verses={newTestament}
              startNumber={11}
            />
          </div>
        </div>
      </section>

      {/* PRAYER */}
      <section className="bhs-prayer-section">
        <div className="bhs-prayer-card">
          <div className="bhs-prayer-icon">
            <Cross size={28} />
          </div>

          <h2>OUR HEARTFELT PRAYER FOR THE BAPTISM OF THE HOLY SPIRIT</h2>

          <div className="bhs-prayer-text">
            <p>
              Heavenly Father, we come before You in the precious name of our
              Lord Jesus Christ.
            </p>

            <p>
              Father, thank You for the wonderful promise and gift of the Holy
              Spirit. We pray for every believer who desires to experience a
              deeper relationship with You.
            </p>

            <p>
              Lord, fill our hearts with Your presence. Give us spiritual
              strength, courage and boldness to proclaim the Gospel of Jesus
              Christ. Help us to understand Your Word, grow in faith and live in
              obedience to Your commandments.
            </p>

            <p>
              Holy Spirit, work within us. Remove every attitude that does not
              please God. Teach us to walk in love, humility, holiness and
              truth. Equip us to serve others faithfully and use the gifts You
              have given us for the glory of Jesus Christ.
            </p>

            <p>
              May our lives become fruitful witnesses of Your grace and power.
            </p>

            <p>In the mighty name of Jesus Christ, we pray. Amen.</p>
          </div>
        </div>
      </section>

      {/* SECOND CONTACT SECTION */}
      <ContactSection position="bottom" />
    </main>
  );
}

export default BaptismHolySpiritPage;

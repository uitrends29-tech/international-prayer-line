
import {
  BookOpen,
  Cross,
  HeartHandshake,
  Phone,
  MessageCircle,
  PlayCircle,
  HandHeart,
  ShieldCheck,
  Flame,
  CheckCircle2,
} from "lucide-react";

import "../../styles/pages/anointing/ReceiveAnointingPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const firstVideos = [
  "Oe8kiU4BFQE",
  "hmQQYiOVt98",
  "xE-vFACxgMY",
  "UZSvOoAUDrA",
];

const secondVideos = [
  "bOrrj-GM51M",
  "JI_zSPHvoxk",
  "26zWKsBmxuQ",
  "3Z8CNBZoC50",
];

const oldTestament = [
  {
    reference: "Exodus 30:30",
    verse:
      "And thou shalt anoint Aaron and his sons, and consecrate them, that they may minister unto me in the priest's office.",
  },
  {
    reference: "1 Samuel 16:13",
    verse:
      "Then Samuel took the horn of oil, and anointed him in the midst of his brethren: and the Spirit of the LORD came upon David from that day forward. So Samuel rose up, and went to Ramah.",
  },
  {
    reference: "1 Kings 19:16",
    verse:
      "And Jehu the son of Nimshi shalt thou anoint to be king over Israel: and Elisha the son of Shaphat of Abelmeholah shalt thou anoint to be prophet in thy room.",
  },
  {
    reference: "Psalm 23:5",
    verse:
      "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
  },
  {
    reference: "Psalm 45:7",
    verse:
      "Thou lovest righteousness, and hatest wickedness: therefore God, thy God, hath anointed thee with the oil of gladness above thy fellows.",
  },
  {
    reference: "Psalm 92:10",
    verse:
      "But my horn shalt thou exalt like the horn of an unicorn: I shall be anointed with fresh oil.",
  },
  {
    reference: "Isaiah 10:27",
    verse:
      "And it shall come to pass in that day, that his burden shall be taken away from off thy shoulder, and his yoke from off thy neck, and the yoke shall be destroyed because of the anointing.",
  },
  {
    reference: "Isaiah 61:1",
    verse:
      "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;",
  },
  {
    reference: "Ezekiel 39:29",
    verse:
      "Neither will I hide my face any more from them: for I have poured out my spirit upon the house of Israel, saith the Lord GOD.",
  },
  {
    reference: "Zechariah 4:6",
    verse:
      "Then he answered and spake unto me, saying, This is the word of the LORD unto Zerubbabel, saying, Not by might, nor by power, but by my spirit, saith the LORD of hosts.",
  },
];

const newTestament = [
  {
    reference: "Luke 4:18",
    verse:
      "The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised,",
  },
  {
    reference: "Acts 10:38",
    verse:
      "How God anointed Jesus of Nazareth with the Holy Ghost and with power: who went about doing good, and healing all that were oppressed of the devil; for God was with him.",
  },
  {
    reference: "2 Corinthians 1:21",
    verse:
      "Now he which stablisheth us with you in Christ, and hath anointed us, is God;",
  },
  {
    reference: "2 Corinthians 1:22",
    verse:
      "Who hath also sealed us, and given the earnest of the Spirit in our hearts.",
  },
  {
    reference: "1 John 2:20",
    verse:
      "But ye have an unction from the Holy One, and ye know all things.",
  },
  {
    reference: "1 John 2:27",
    verse:
      "But the anointing which ye have received of him abideth in you, and ye need not that any man teach you: but as the same anointing teacheth you of all things, and is truth, and is no lie, and even as it hath taught you, ye shall abide in him.",
  },
  {
    reference: "Hebrews 1:9",
    verse:
      "Thou hast loved righteousness, and hated iniquity; therefore God, even thy God, hath anointed thee with the oil of gladness above thy fellows.",
  },
  {
    reference: "1 Peter 2:9",
    verse:
      "But ye are a chosen generation, a royal priesthood, an holy nation, a peculiar people; that ye should shew forth the praises of him who hath called you out of darkness into his marvellous light:",
  },
  {
    reference: "Ephesians 3:16",
    verse:
      "That he would grant you, according to the riches of his glory, to be strengthened with might by his Spirit in the inner man;",
  },
  {
    reference: "1 Corinthians 2:12",
    verse:
      "Now we have received, not the spirit of the world, but the spirit which is of God; that we might know the things that are freely given to us of God.",
  },
];

const anointingBenefits = [
  "Preach and share the Gospel with courage.",
  "Pray with faith and compassion for people.",
  "Serve the Church and community faithfully.",
  "Understand and communicate God's Word.",
  "Encourage the broken-hearted and strengthen the weak.",
  "Resist temptation and grow in holiness.",
  "Use spiritual gifts responsibly.",
  "Demonstrate the love and character of Jesus Christ.",
];

const seekingSteps = [
  {
    title: "Develop a Personal Relationship with God:",
    description:
      "Spend time in prayer, worship and the study of Scripture.",
  },
  {
    title: "Seek the Holy Spirit:",
    description:
      "Ask God to strengthen and empower you for Christian living and service.",
  },
  {
    title: "Live a Consecrated Life:",
    description:
      "Turn away from sin and seek purity, humility and obedience.",
  },
  {
    title: "Remain Filled with the Spirit:",
    description:
      "Continue seeking God's presence and guidance throughout your life.",
  },
  {
    title: "Serve with Love:",
    description:
      "Use every opportunity and gift to help others and glorify Christ.",
  },
  {
    title: "Give Glory to God:",
    description:
      "Remember that every ability, opportunity and spiritual blessing comes from God.",
  },
];

function VideoGrid({ videos }) {
  return (
    <div className="receive-anoint-video-grid">
      {videos.map((video) => (
        <div className="receive-anoint-video" key={video}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}`}
            title="Receive the Anointing of the Holy Spirit"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

function BibleVerseSection({ title, verses, startNumber }) {
  return (
    <div className="receive-anoint-scripture-column">
      <h3>{title}</h3>

      <div className="receive-anoint-verses">
        {verses.map((item, index) => (
          <article
            className="receive-anoint-verse-card"
            key={item.reference}
          >
            <span className="receive-anoint-verse-number">
              {startNumber + index}
            </span>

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

function ReceiveAnointingPage() {
  return (
    <main className="receive-anoint-page">
      {/* PAGE INTRODUCTION */}
      <section className="receive-anoint-hero">
        <div className="receive-anoint-container">
          <span className="receive-anoint-eyebrow">
            ANOINTING MAIN MENU
          </span>

          <h1>RECEIVE ANOINTING</h1>

          <h2>
            RECEIVE THE ANOINTING OF THE HOLY SPIRIT – POWER, GRACE AND
            EMPOWERMENT FOR GOD'S WORK
          </h2>

          <div className="receive-anoint-intro">
            <p>
              The anointing of the Holy Spirit is an important part of
              Christian life and ministry. Throughout the Bible, anointing
              is associated with God's calling, consecration, empowerment
              and work through His servants.
            </p>

            <p>
              In the Old Testament, prophets, priests and kings were
              anointed for specific responsibilities. In the New Testament,
              we see how Jesus Christ was anointed with the Holy Spirit and
              power to preach the Gospel, heal the broken-hearted and serve
              humanity.
            </p>

            <p>
              Today, the Holy Spirit works in the lives of believers,
              strengthening them to live according to God's Word, serve
              others with love and fulfil the responsibilities God has
              entrusted to them.
            </p>

            <p>
              At <strong>GOD’S FAMILY</strong>, we encourage believers to
              seek the anointing and empowerment of the Holy Spirit with
              humility, faith and a sincere desire to glorify Jesus Christ.
            </p>
          </div>
        </div>
      </section>

      {/* FIRST FOUR VIDEOS LEFT, ORIGINAL CONTENT RIGHT */}
      <section className="receive-anoint-video-section">
        <div className="receive-anoint-container">
          <div className="receive-anoint-split">
            <div className="receive-anoint-video-side">
              <VideoGrid videos={firstVideos} />
            </div>

            <div className="receive-anoint-content-side">
              <div className="receive-anoint-section-heading">
                <span><BookOpen size={19} /></span>
                <h2>WHAT IS THE ANOINTING OF THE HOLY SPIRIT?</h2>
              </div>

              <p>
                The anointing of the Holy Spirit refers to God's empowering
                presence and work in a person's life. It is not a reason for
                pride, superiority or personal fame. It is given for God's
                glory and for the service and blessing of others.
              </p>

              <h3>The anointing helps believers to:</h3>

              <ul className="receive-anoint-benefit-list">
                {anointingBenefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckCircle2 size={17} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND FOUR VIDEOS RIGHT, ORIGINAL CONTENT LEFT */}
      <section className="receive-anoint-video-section receive-anoint-video-section-alt">
        <div className="receive-anoint-container">
          <div className="receive-anoint-split receive-anoint-split-reverse">
            <div className="receive-anoint-content-side">
              <div className="receive-anoint-section-heading">
                <span><Flame size={19} /></span>
                <h2>HOW CAN WE SEEK THE ANOINTING?</h2>
              </div>

              <div className="receive-anoint-steps">
                {seekingSteps.map((step, index) => (
                  <article
                    className="receive-anoint-step"
                    key={step.title}
                  >
                    <span className="receive-anoint-step-number">
                      {index + 1}
                    </span>

                    <p>
                      <strong>{step.title}</strong>{" "}
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="receive-anoint-encouragement">
                <HeartHandshake size={25} />

                <p>
                  Dear friend, the purpose of anointing is not to make a
                  person famous or powerful in the eyes of the world. It is
                  to make that person a faithful servant of God. Seek the
                  Holy Spirit with a humble heart and allow Him to use your
                  life for His glory.
                </p>
              </div>

              <p className="receive-anoint-invitation">
                <strong>
                  GOD’S FAMILY welcomes your prayer requests for spiritual
                  empowerment, ministry, Christian service and a deeper
                  walk with the Holy Spirit.
                </strong>
              </p>
            </div>

            <div className="receive-anoint-video-side">
              <VideoGrid videos={secondVideos} />
            </div>
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="receive-anoint-scripture-section">
        <div className="receive-anoint-container">
          <div className="receive-anoint-main-heading">
            <span><BookOpen size={22} /></span>
            <h2>HOLY BIBLE VERSES – KJV</h2>
            <p>
              Bible verses about the anointing and empowerment of the Holy
              Spirit.
            </p>
          </div>

          <div className="receive-anoint-scripture-grid">
            <BibleVerseSection
              title="Old Testament – 10 Verses"
              verses={oldTestament}
              startNumber={1}
            />

            <BibleVerseSection
              title="New Testament – 10 Verses"
              verses={newTestament}
              startNumber={11}
            />
          </div>
        </div>
      </section>

      {/* PRAYER */}
      <section className="receive-anoint-prayer-section">
        <div className="receive-anoint-prayer-card">
          <div className="receive-anoint-prayer-icon">
            <Cross size={28} />
          </div>

          <h2>OUR HEARTFELT PRAYER TO RECEIVE THE ANOINTING</h2>

          <div className="receive-anoint-prayer-text">
            <p>
              Heavenly Father, we come before You in the precious name of
              our Lord Jesus Christ.
            </p>

            <p>
              Father, we thank You for the gift and work of the Holy Spirit.
              We ask You to strengthen us with Your Spirit and prepare our
              hearts for the work You have entrusted to us.
            </p>

            <p>
              Holy Spirit, fill us with wisdom, understanding, courage and
              love. Help us to share the Gospel faithfully, pray for those
              who are suffering and serve people with humility and
              compassion.
            </p>

            <p>
              Remove pride, selfishness and every desire for personal
              recognition. Teach us to use our abilities and spiritual
              gifts responsibly for the glory of Jesus Christ.
            </p>

            <p>
              Lord, make our lives fruitful. Let our words bring
              encouragement, our actions demonstrate kindness and our
              service bring blessings to others.
            </p>

            <p>
              May Your anointing strengthen us to live faithfully and
              fulfil Your purpose throughout our lives.
            </p>

            <p>
              In the mighty name of Jesus Christ, we pray. Amen.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT NUMBERS - DISPLAYED ONCE */}
      <section className="receive-anoint-contact-section">
        <div className="receive-anoint-container">
          <div className="receive-anoint-contact-heading">
            <span><HandHeart size={23} /></span>
            <h2>PRAYER HELPLINE PHONE NUMBER</h2>
            <p className="anoint-contact-intro">
  For prayer, spiritual guidance and support, please contact us through the numbers below.
</p>
          </div>

          <div className="receive-anoint-contact-grid">
            {contacts.map((number) => (
              <article
                className="receive-anoint-contact-card"
                key={number}
              >
                <strong>{number}</strong>

                <div className="receive-anoint-contact-actions">
                  <a href={`tel:${number}`}>
                    <Phone size={16} />
                    Call
                  </a>

                  <a
                    href={`https://wa.me/${number.replace("+", "")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ReceiveAnointingPage;

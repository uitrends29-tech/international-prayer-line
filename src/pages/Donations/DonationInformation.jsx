import React from "react";
import {
  HeartHandshake,
  HandHeart,
  BookOpen,
  Landmark,
  Globe2,
  MessageCircle,
  Heart,
  UserRound,
  Gift,
  ShieldCheck,
} from "lucide-react";
import "./DonationInformation.css";

const ministryReasons = [
  {
    title: "Prayer and Counselling Ministry",
    description:
      "Extend prayer support, spiritual counselling and encouragement to individuals and families facing difficult situations.",
    icon: HeartHandshake,
  },
  {
    title: "Evangelism Ministry",
    description:
      "Share the Good News of Jesus Christ through village outreach, Gospel literature and social media.",
    icon: Globe2,
  },
  {
    title: "Follow-Up Ministry",
    description:
      "Encourage new believers through personal visits, telephone calls, WhatsApp communication and Bible study.",
    icon: MessageCircle,
  },
  {
    title: "Soul Winning Ministry",
    description:
      "Share the message of salvation and encourage people to follow Jesus Christ.",
    icon: Heart,
  },
  {
    title: "Discipleship Ministry",
    description:
      "Help believers grow in faith through Bible teaching, prayer and spiritual guidance.",
    icon: BookOpen,
  },
  {
    title: "Church Planting Ministry",
    description:
      "Support prayer fellowships, local congregations and church-building initiatives according to available resources.",
    icon: Landmark,
  },
  {
    title: "Sunday School Ministry",
    description:
      "Help children learn the Word of God and grow in Christian values.",
    icon: Gift,
  },
  {
    title: "Love and Compassion Ministry",
    description:
      "Extend practical care and assistance to poor families, widows, orphans, blind and disabled persons, people affected by leprosy and other vulnerable individuals.",
    icon: HandHeart,
  },
  {
    title: "Meetings and Programmes",
    description:
      "Organise prayer meetings, fasting prayers, Bible studies, worship gatherings and special spiritual programmes.",
    icon: UserRound,
  },
];

const bibleVerses = [
  {
    verse:
      "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
    reference: "2 Corinthians 9:7 (KJV)",
  },
  {
    verse:
      "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
    reference: "Proverbs 19:17 (KJV)",
  },
  {
    verse:
      "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
    reference: "Luke 6:38 (KJV)",
  },
  {
    verse:
      "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
    reference: "Acts 20:35 (KJV)",
  },
  {
    verse:
      "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
    reference: "Proverbs 11:25 (KJV)",
  },
  {
    verse:
      "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
    reference: "1 Chronicles 29:14 (KJV)",
  },
  {
    verse:
      "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
    reference: "Hebrews 13:16 (KJV)",
  },
  {
    verse:
      "And God is able to make all grace abound toward you; that ye, always having all sufficiency in all things, may abound to every good work:",
    reference: "2 Corinthians 9:8 (KJV)",
  },
];

const donorInformation = [
  "All donations are completely voluntary and should be given according to one's willingness and ability.",
  "No person is required to make a donation to receive prayer, counselling or spiritual support from GOD’S FAMILY MINISTRY.",
  "Donations do not guarantee healing, miracles, financial prosperity or any particular spiritual outcome.",
  "Please verify the ministry's authorised payment details before transferring money.",
  "If you have already made a donation, kindly provide the transaction reference number so that we can identify and acknowledge your contribution.",
  "Donation receipts and any applicable tax-related documentation will be issued only in accordance with the ministry's actual procedures and applicable laws. Please contact us to confirm eligibility before making a donation for tax purposes.",
  "We are committed to using contributions responsibly for the ministry's activities and charitable purposes, subject to available resources and applicable requirements.",
];

const bankAccounts = [
  {
    name: "Pranaya Ranjan Pani P",
    account: "33321029851",
    mobile: "+918754054789",
  },
  {
    name: "CHRISTADASI PANI",
    account: "20270942294",
    mobile: "+919677486631",
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="di-heading">
      {Icon && (
        <span className="di-heading-icon">
          <Icon size={22} />
        </span>
      )}
      <div>
        {eyebrow && <span className="di-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function BankDetails() {
  return (
    <section className="di-section di-bank-section">
      <SectionHeading
        eyebrow="AUTHORISED PAYMENT INFORMATION"
        title="Bank Details for Direct Transaction"
        description="You can send your donation or free-will offering through the following details."
        icon={Landmark}
      />

      <div className="di-bank-grid">
        {bankAccounts.map((account) => (
          <article className="di-bank-card" key={account.account}>
            <div className="di-bank-card-title">
              <Landmark size={20} />
              <h3>{account.name}</h3>
            </div>
            {[
              ["Bank", "State Bank of India (SBI)"],
              ["Account Number", account.account],
              ["IFSC", "SBIN0013074"],
              ["SWIFT Code", "SBININBB473"],
              ["Branch Code", "13074"],
              ["MICR", "632002100"],
              ["CIF No.", "86955694425"],
              ["Branch", "Katpadi Branch, Vellore, Tamil Nadu, India"],
              ["Mobile", account.mobile],
            ].map(([label, value]) => (
              <div className="di-bank-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </article>
        ))}
      </div>

      <div className="di-bank-note">
        <ShieldCheck size={19} />
        <p>
          Please independently confirm the account holder's name, account
          number, IFSC and other required banking information before transferring
          funds. Never share your PIN, password or OTP.
        </p>
      </div>
    </section>
  );
}

export default function DonationInformation() {
  return (
    <div className="di-page">
      <section className="di-section di-invitation">
        <span className="di-eyebrow">A HEARTFELT INVITATION</span>
        <h2>Dear Beloved Brothers and Sisters in Christ,</h2>
        <p>
          Greetings to you in the precious name of our Lord and Saviour Jesus
          Christ!
        </p>
        <p>
          We sincerely thank God for touching your heart and inspiring you to
          support the mission and activities of GOD’S FAMILY – The Universal
          Family.
        </p>
        <p>
          GOD’S FAMILY MINISTRY is committed to sharing the Gospel of Jesus
          Christ, praying for suffering individuals and families, strengthening
          broken homes, encouraging the needy, and extending love and compassion
          to people who are facing difficulties in life.
        </p>
        <p>
          Through your voluntary and generous contributions, you can become a
          valuable part of these efforts. Your support can help us extend our
          prayer ministry, evangelistic activities, follow-up programmes,
          discipleship, church planting, Sunday School programmes, and Love and
          Compassion Ministry.
        </p>
        <p>
          Every contribution, whether small or large, is sincerely appreciated.
          What matters is not the amount you give, but the love, faith and
          willingness with which you give.
        </p>
      </section>

      <section className="di-section">
        <SectionHeading
          eyebrow="PARTNER WITH OUR MISSION"
          title="Why Should You Support GOD’S FAMILY MINISTRY?"
          description="Your generous contribution may help us to:"
          icon={HandHeart}
        />
        <div className="di-reasons-grid">
          {ministryReasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="di-reason-card" key={item.title}>
                <div className="di-reason-top">
                  <span className="di-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="di-reason-icon">
                    <Icon size={21} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
        <p className="di-emphasis">
          Your support will help us reach more people with the love, hope and
          message of Jesus Christ.
        </p>
      </section>

      <section className="di-section di-scripture-section">
        <SectionHeading
          eyebrow="GIVING WITH A WILLING HEART"
          title="Biblical Teaching About Giving"
          description="The Holy Bible teaches us to give willingly, cheerfully and generously. Christian giving should come from a loving and grateful heart, not from compulsion or pressure."
          icon={BookOpen}
        />
        <div className="di-verses-grid">
          {bibleVerses.map((item, index) => (
            <article className="di-verse-card" key={item.reference}>
              <span className="di-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>“{item.verse}”</p>
              <strong>{item.reference}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="di-section di-generosity">
        <span className="di-generosity-icon">
          <HeartHandshake size={28} />
        </span>
        <span className="di-eyebrow">LOVE · PRAYER · COMPASSION</span>
        <h2>Your Generosity Can Become a Blessing to Someone</h2>
        <p>Dear Beloved Friends,</p>
        <p>
          Somewhere in the world, a family may be waiting for encouragement. A
          poor child may be longing for educational support. A lonely widow may
          be hoping for someone to care. A sick person may be waiting for prayer
          and comfort. A family in distress may need someone to listen, guide
          and encourage them.
        </p>
        <p>
          Together, through love, prayer, compassion and generous hearts, we can
          reach out to such people and remind them that they are not forgotten.
        </p>
        <p>
          Your contribution can become a means of extending kindness, sharing
          hope and supporting the work of God's Kingdom.
        </p>
        <p>
          We humbly request you to join hands with us in this noble mission.
          Give cheerfully, pray faithfully and participate willingly according
          to the blessings and resources God has entrusted to you.
        </p>
        <strong>
          May the Lord bless you and your family with His grace, peace and
          guidance.
        </strong>
      </section>

      <section className="di-section di-donor-section">
        <SectionHeading
          eyebrow="PLEASE READ BEFORE GIVING"
          title="Important Information for Donors"
          icon={ShieldCheck}
        />
        <ol className="di-donor-list">
          {donorInformation.map((item, index) => (
            <li key={index}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <BankDetails />
    </div>
  );
}

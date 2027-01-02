import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Heart,
  HandHeart,
  Gift,
  Church,
  Globe2,
  ShieldCheck,
  Wallet,
  Landmark,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Send,
  CreditCard,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "../../styles/pages/donations/DonationsPage.css";
import SEO from "../../components/common/SEO";

const contacts = [
  { display: "+91 87540 54789", number: "918754054789" },
  { display: "+91 96774 86631", number: "919677486631" },
  { display: "+91 81240 13328", number: "918124013328" },
  { display: "+91 87546 85724", number: "918754685724" },
];

const missionItems = [
  "Support Gospel proclamation and evangelistic outreach.",
  "Strengthen prayer and counselling ministries.",
  "Encourage Bible teaching and discipleship programs.",
  "Support Gospel literature and Christian media outreach.",
  "Encourage church planting and the strengthening of Christian fellowships.",
  "Extend love and compassion to poor and needy families.",
  "Encourage educational support for underprivileged children wherever possible.",
  "Assist vulnerable individuals and communities according to available resources.",
  "Support suitable ministry programs, camps, seminars, and spiritual gatherings.",
  "Continue serving God by serving His people.",
];

const supportAreas = [
  {
    icon: Globe2,
    title: "Gospel Outreach",
    description:
      "People who have not yet heard the Gospel and communities that need spiritual encouragement.",
  },
  {
    icon: HandHeart,
    title: "People in Need",
    description:
      "Poor and needy families, destitute people, and families facing difficult circumstances.",
  },
  {
    icon: Heart,
    title: "Compassion Ministries",
    description:
      "Blind and physically challenged individuals, people affected by leprosy, widows, and orphans.",
  },
  {
    icon: Gift,
    title: "Children and Families",
    description:
      "Children from underprivileged families and people who are suffering, rejected, or neglected.",
  },
];

const givingVerses = [
  {
    reference: "2 Corinthians 9:7",
    text: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "Proverbs 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Luke 6:38",
    text: "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
  },
  {
    reference: "Acts 20:35",
    text: "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Proverbs 11:25",
    text: "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
  },
  {
    reference: "1 Chronicles 29:14",
    text: "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Matthew 6:3–4",
    text: "But when thou doest alms, let not thy left hand know what thy right hand doeth: That thine alms may be in secret: and thy Father which seeth in secret himself shall reward thee openly.",
  },
  {
    reference: "Hebrews 13:16",
    text: "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "2 Corinthians 8:12",
    text: "For if there be first a willing mind, it is accepted according to that a man hath, and not according to that he hath not.",
  },
  {
    reference: "Philippians 4:19",
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`don-heading ${light ? "don-heading-light" : ""}`}>
      <span className="don-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
const donationSlides = [
  {
    label: "GENERAL DONATION",
    title: "Support the Work of God",
    description:
      "Support Gospel proclamation, prayer ministry, Christian service and compassion for people and families in need.",
    buttonText: "Explore General Donation",
    link: "/donation/general-donation",
    icon: HandHeart,
  },
  {
    label: "ONLINE DONATION",
    title: "Give With a Cheerful Heart",
    description:
      "Learn about the available online donation methods and contact our ministry for payment-related information.",
    buttonText: "Explore Online Donation",
    link: "/donation/online-donation",
    icon: Smartphone,
  },
  {
    label: "DONATION FORM",
    title: "Partner With Our Ministry",
    description:
      "Use the donation form to share your details and express your willingness to support the ministry.",
    buttonText: "Open Donation Form",
    link: "/donation/donation-form",
    icon: CreditCard,
  },
  {
    label: "MEMBERSHIP FORM",
    title: "Become Part of God's Family",
    description:
      "Connect with our ministry and express your interest in becoming a member of GOD'S FAMILY.",
    buttonText: "Open Membership Form",
    link: "/donation/membership-form",
    icon: Heart,
  },
];
function DonationHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % donationSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = donationSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  const previousSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + donationSlides.length) % donationSlides.length,
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % donationSlides.length);
  };

  return (
    <section className="don-hero">
      <div className="don-hero-pattern" />

      <div className="don-container">
        <div className="don-hero-content" key={activeSlide}>
          <span className="don-hero-kicker">
            INTERNATIONAL PRAYER LINE – GOD'S FAMILY
          </span>

          <div className="don-hero-icon">
            <SlideIcon size={25} />
          </div>

          <span className="don-hero-label">{currentSlide.label}</span>

          <h1>{currentSlide.title}</h1>

          <div className="don-hero-divider" />

          <p>{currentSlide.description}</p>

          <Link to={currentSlide.link} className="don-hero-button">
            {currentSlide.buttonText}
            <ArrowUpRight size={18} />
          </Link>

          <span className="don-hero-ministry">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>
        </div>
      </div>

      <div className="don-hero-controls">
        <button
          type="button"
          className="don-hero-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={21} />
        </button>

        <div className="don-hero-dots">
          {donationSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`don-hero-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className="don-hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}
function ContactNumbers({ call = true }) {
  return (
    <div className="don-contact-numbers">
      {contacts.map((item) => (
        <div className="don-contact-number" key={item.number}>
          <strong>{item.display}</strong>
          <div className="don-number-actions">
            {call && (
              <a
                href={`tel:+${item.number}`}
                aria-label={`Call ${item.display}`}
              >
                <Phone size={15} />
                Call
              </a>
            )}
            <a
              href={`https://wa.me/${item.number}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp ${item.display}`}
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

function DonationContactCard({ title, description }) {
  return (
    <article className="don-contact-card">
      <div className="don-card-icon">
        <HeartHandshakeIcon />
      </div>
      <div>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        <ContactNumbers call={false} />
      </div>
    </article>
  );
}

function HeartHandshakeIcon() {
  return <HandHeart size={25} />;
}

function BankDetailsCard({
  title,
  accountName,
  accountNumber,
  ifsc,
  swift,
  branchCode,
  micr,
  branch,
  mobile,
}) {
  const details = [
    ["Account Holder Name", accountName],
    ["Bank", "State Bank of India (SBI)"],
    ["Account Number", accountNumber],
    ["IFSC Code", ifsc],
    ["SWIFT Code", swift],
    ["Branch Code", branchCode],
    ["MICR", micr],
    ["Branch", branch],
  ];

  return (
    <article className="don-bank-card">
      <div className="don-card-title">
        <span className="don-card-icon">
          <Landmark size={23} />
        </span>
        <div>
          <span className="don-small-label">BANK TRANSFER</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="don-bank-details">
        {details.map(([label, value]) => (
          <div
            className={`don-bank-detail ${
              label === "Account Number" ? "don-bank-account" : ""
            } ${label === "Branch" ? "don-bank-full" : ""}`}
            key={label}
          >
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}

        <div className="don-bank-detail don-bank-full">
          <span>Mobile Number</span>
          <a href={`tel:${mobile.replace(/\s/g, "")}`}>{mobile}</a>
        </div>
      </div>
    </article>
  );
}

function WesternUnionCard({ name, mobile }) {
  return (
    <article className="don-transfer-card">
      <div className="don-card-icon">
        <Send size={23} />
      </div>
      <div className="don-transfer-content">
        <span className="don-small-label">INTERNATIONAL MONEY TRANSFER</span>
        <h3>Western Union / MoneyGram Details</h3>
        <strong className="don-recipient-name">{name}</strong>
        <div className="don-address">
          <MapPin size={17} />
          <p>
            No. 18, 3rd Main Road, Bharathinagar,
            <br />
            3rd Cross, Dharapadavedu, Katpadi,
            <br />
            Vellore – 632007, Tamil Nadu State, India.
          </p>
        </div>
        <a
          className="don-mobile-link"
          href={`tel:${mobile.replace(/\s/g, "")}`}
        >
          <Phone size={15} />
          {mobile}
        </a>
      </div>
    </article>
  );
}

export default function DonationsPage() {
  return (
    <main className="don-page">
      {/* HERO */}
      <SEO
        title="International Prayer Tower"
        description="Connect with International Prayer Line – God's Family through our International Prayer Tower. Share your prayer requests and join us in prayer for healing, peace, protection, family blessings and God's guidance."
        path="/prayer-tower/online-prayer-tower"
      />

      <DonationHero />

      {/* INTRODUCTION */}
      <section className="don-section don-introduction">
        <div className="don-container don-intro-layout">
          <aside className="don-intro-aside">
            <div className="don-aside-icon">
              <Gift size={42} />
            </div>
            <span>GIVING WITH PURPOSE</span>
            <h3>Every willing gift matters.</h3>
          </aside>

          <div className="don-intro-content">
            <SectionHeading
              eyebrow="A HEART OF GENEROSITY"
              title="DONATION – Supporting God’s Work"
            />

            <p className="don-intro-lead">
              DONATION – Supporting the Work of God Through Giving, Partnership,
              and Christian Service
            </p>

            <p>
              Your voluntary contribution can help strengthen the work of the
              Gospel and extend love and compassion to people who are suffering,
              poor, needy, neglected, and vulnerable.
            </p>

            {/* <a href="#donation-methods" className="don-primary-button">
              Explore Donation Methods
            </a> */}

            <p>
              ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA believes that
              giving is an expression of love, gratitude, faith, and willingness
              to serve Almighty God. Through the generous support of willing
              individuals, families, churches, and well-wishers, we desire to
              strengthen the work of the Gospel and extend love and compassion
              to people who are suffering, poor, needy, neglected, and
              vulnerable.
            </p>

            <p>
              Your voluntary contribution can help support various ministry
              activities, including evangelism, prayer ministry, Gospel
              literature distribution, discipleship, church planting, children's
              ministry, and love and compassion initiatives, subject to
              available resources and applicable requirements.
            </p>

            <p>
              We sincerely appreciate every person who remembers this ministry
              in prayer and every individual who willingly supports its work.
            </p>

            <p>
              We welcome voluntary financial support from individuals, families,
              churches, and well-wishers who desire to partner with ONLINE
              PRAYER TOWER INDIA - GOD'S FAMILY INDIA in its ministry
              activities.
            </p>

            <div className="don-note">
              <CheckCircle2 size={20} />
              <p>
                Every contribution should be given willingly and according to
                one's ability. We do not wish to place pressure or compulsion on
                anyone to donate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRADITIONAL PAYMENT */}
      <section className="don-traditional">
        <div className="don-container don-traditional-inner">
          <div className="don-traditional-icon">
            <Wallet size={32} />
          </div>
          <div>
            <span className="don-eyebrow">TRADITIONAL PAYMENT METHODS</span>
            <h2>Through Cheques / Demand Drafts (DD) / Money Orders</h2>
            <p>
              Those who wish to support the ministry through traditional payment
              methods may use a cheque, demand draft, or money order, subject to
              applicable banking and postal regulations.
            </p>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="don-section don-vision">
        <div className="don-container don-vision-layout">
          <div className="don-vision-graphic">
            <div>
              <Church size={45} />
              <strong>OUR VISION</strong>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="OUR VISION"
              title="Encouraging Cheerful Giving and Christian Partnership"
            />
            <p>
              Our vision is to encourage cheerful giving and Christian
              partnership for the advancement of God's Kingdom, the proclamation
              of the Gospel of Jesus Christ, and the service of people in need.
            </p>
            <p>
              We desire to use every contribution responsibly, transparently,
              and prayerfully for the purposes for which it is received.
            </p>
          </div>
        </div>
      </section>

      {/* ONLINE DONATION CONTACTS */}
      <section className="don-dark-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="CONNECT WITH OUR MINISTRY"
            title="ONLINE DONATION CONTACT DETAILS"
            description="For online donation-related enquiries, please contact us through WhatsApp."
            light
          />

          <div className="don-contact-grid">
            <DonationContactCard
              title="FOR ONLINE DONATION CONTACT NUMBER"
              description="WhatsApp support for online donation enquiries."
            />
            <DonationContactCard
              title="FOR ONLINE DONATION MOBILE NUMBER"
              description="Reach our ministry through any of the following WhatsApp numbers."
            />
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="don-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="OUR MISSION"
            title="Serving God Through Voluntary Giving"
            description="Through voluntary donations and ministry partnerships, we seek to:"
          />

          <div className="don-mission-grid">
            {missionItems.map((item, index) => (
              <article className="don-mission-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <CheckCircle2 size={19} />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SUPPORT MATTERS */}
      <section className="don-section don-light-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="YOUR PARTNERSHIP MATTERS"
            title="Why Your Support Matters"
            description="Your voluntary support can become a meaningful contribution towards the work of Christian ministry."
          />

          <div className="don-impact-grid">
            {supportAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <article className="don-impact-card" key={area.title}>
                  <span className="don-impact-index">0{index + 1}</span>
                  <div className="don-card-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              );
            })}
          </div>

          <div className="don-impact-message">
            <HandHeart size={26} />
            <p>
              Through your partnership, we desire to extend the message of God's
              love and compassion to people and families who need encouragement,
              care, and support.
            </p>
          </div>
        </div>
      </section>

      {/* CHARITY CONTACTS */}
      <section className="don-dark-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="CHARITY AND COMPASSION"
            title="ONLINE DONATION FOR CHARITY"
            description="Contact our ministry through WhatsApp for donation-related enquiries and information."
            light
          />

          <div className="don-contact-grid">
            <DonationContactCard
              title="ONLINE DONATION FOR CHARITY CONTACT NUMBER"
              description="WhatsApp contact details for charity donation enquiries."
            />
            <DonationContactCard
              title="ONLINE DONATION FOR CHARITY WHATSAPP NUMBER"
              description="Connect with our ministry using any number below."
            />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="don-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="THE WORD OF GOD"
            title="Biblical Teaching About Giving"
            description="Selected Bible verses from the King James Version (KJV)."
          />

          <div className="don-scripture-grid">
            {givingVerses.map((verse, index) => (
              <article className="don-scripture-card" key={verse.reference}>
                <div className="don-scripture-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Quote size={21} />
                </div>
                <p>“{verse.text}”</p>
                <strong>{verse.reference} (KJV)</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DONATION METHODS */}
      <section className="don-section don-light-section" id="donation-methods">
        <div className="don-container">
          <SectionHeading
            eyebrow="WAYS TO SUPPORT THE MINISTRY"
            title="You Can Send Your Donation"
            description="You can send your donation, free will offering, thanksgiving offering, tithe, etc., through the details given below."
          />

          <div className="don-payment-option">
            <div className="don-payment-icon">
              <CreditCard size={30} />
            </div>
            <div>
              <span className="don-small-label">TRADITIONAL PAYMENT</span>
              <h3>Through DD / Cheque / Money Order</h3>
              <p>
                Send your contribution to the GOD'S FAMILY address provided
                below.
              </p>
            </div>
          </div>

          <div className="don-or-divider">
            <span />
            <strong>OR</strong>
            <span />
          </div>

          <div className="don-payment-option don-upi-option">
            <div className="don-payment-icon">
              <Smartphone size={30} />
            </div>
            <div className="don-payment-content">
              <span className="don-small-label">DIGITAL PAYMENT</span>
              <h3>Through GPay / PhonePe / Paytm / UPI</h3>
              <p>
                Mobile Numbers: <strong>8754054789 / 9677486631</strong>
              </p>
              <div className="don-payment-links">
                <a
                  href="https://wa.me/918754054789"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} />
                  Contact 8754054789
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href="https://wa.me/919677486631"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} />
                  Contact 9677486631
                  <ArrowUpRight size={15} />
                </a>
              </div>
              <small>
                Please confirm the correct payment details with the ministry
                before transferring funds.
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* BANK DETAILS */}
      <section className="don-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="DIRECT BANK TRANSFER"
            title="Bank Details for Direct Transaction"
            description="Please verify the beneficiary and account information before making a bank transfer."
          />

          <div className="don-bank-grid">
            <BankDetailsCard
              title="SBI Account – Pranaya Ranjan Pani P"
              accountName="Pranaya Ranjan Pani P"
              accountNumber="33321029851"
              ifsc="SBIN0013074"
              swift="SBININBB473"
              branchCode="13074"
              micr="632002100"
              branch="Katpadi Branch, Vellore, Tamil Nadu State, India"
              mobile="+91 8754054789"
            />

            <BankDetailsCard
              title="SBI Account – Christadasi Pani"
              accountName="CHRISTADASI PANI"
              accountNumber="20270942294"
              ifsc="SBIN0013074"
              swift="SBININBB473"
              branchCode="13074"
              micr="632002100"
              branch="Katpadi Branch, Vellore, Tamil Nadu State, India"
              mobile="+91 9677486631"
            />
          </div>

          <div className="don-bank-note">
            <ShieldCheck size={22} />
            <p>
              Before transferring money, independently confirm the account
              holder's name, account number, IFSC, and other required banking
              details with the ministry. Do not rely on an old or forwarded
              payment message.
            </p>
          </div>
        </div>
      </section>

      {/* WESTERN UNION */}
      <section className="don-section don-light-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="INTERNATIONAL TRANSFER"
            title="Western Union Money Transfer Details"
            description="The following recipient details were provided for international money transfer enquiries."
          />

          <div className="don-transfer-grid">
            <WesternUnionCard
              name="Pranaya Ranjan Pani"
              mobile="+91 8754054789"
            />
            <WesternUnionCard
              name="CHRISTADASI PANI (W/O – Pranaya Ranjan Pani)"
              mobile="+91 9677486631"
            />
          </div>
        </div>
      </section>

      {/* FINAL INVITATION */}
      <section className="don-invitation">
        <div className="don-container don-invitation-inner">
          <div className="don-invitation-icon">
            <HandHeart size={42} />
          </div>
          <span className="don-eyebrow">PARTNER WITH US</span>
          <h2>Give Willingly. Serve Faithfully. Share God's Love.</h2>
          <p>
            We sincerely thank every individual, family, church, and well-wisher
            who remembers GOD'S FAMILY INDIA in prayer and supports its ministry
            activities. May every act of willing generosity help bring
            encouragement, compassion, and hope to those in need.
          </p>
          <div className="don-invitation-motto">
            <span>GOD’S FAMILY MINISTRY</span>
            <strong>Serving God by Serving His People</strong>
            <p>
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
              WORLD.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="don-section">
        <div className="don-container">
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title="Contact GOD'S FAMILY INDIA"
            description="For donation enquiries and ministry partnership information."
          />

          <div className="don-final-contact">
            <div className="don-leadership">
              <div className="don-leadership-icon">
                <Church size={31} />
              </div>
              <span>MINISTRY LEADERSHIP</span>
              <h3>GOD’S FAMILY INDIA</h3>
              <p>Founder Cum President</p>
              <strong>Pastor P. R. Pani</strong>
            </div>

            <div className="don-contact-info">
              <h3>
                <Phone size={19} />
                WhatsApp / Mobile Numbers
              </h3>
              <ContactNumbers />

              <h3 className="don-email-title">
                <Mail size={19} />
                Email Address
              </h3>
              <a href="mailto:godsfamily2000@gmail.com">
                godsfamily2000@gmail.com
              </a>
              <a href="mailto:godsfamily2001@gmail.com">
                godsfamily2001@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="don-closing">
        <div className="don-closing-inner">
          <div className="don-closing-icon">
            <Heart size={27} />
          </div>
          <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
          <h2>WE LOVE. WE CARE. WE SHARE.</h2>
          <div className="don-closing-divider" />
          <p>AND WE PRAY FOR THE FAMILIES OF THE WORLD.</p>
          <strong>Serving God by Serving His People</strong>
        </div>
      </section>
    </main>
  );
}

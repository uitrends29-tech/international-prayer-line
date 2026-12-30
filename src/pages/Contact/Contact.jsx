
import {
  ArrowRight,
  BookOpen,
  Church,
  Globe,
  Heart,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

// import SEO from "../../components/common/SEO";
import ContactForm from "./ContactForm";
import "./Contact.css";

const contacts = [
  { number: "+91 8754054789", link: "918754054789" },
  { number: "+91 9677486631", link: "919677486631" },
  { number: "+91 8124013328", link: "918124013328" },
  { number: "+91 8754685724", link: "918754685724" },
];

const prayerNeeds = [
  "Divine healing and good health.",
  "Deliverance from spiritual bondages, fear, evil influences and harmful habits.",
  "Freedom from the power of darkness through Jesus Christ.",
  "Baby Blessing – the precious gift of a child.",
  "Children's wisdom, health, protection and bright future.",
  "Family peace, love, unity and restoration.",
  "Job, business, financial and other family needs.",
];

const hopeVerses = [
  {
    reference: "Matthew 11:28 (KJV)",
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "Psalm 34:17 (KJV)",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "James 5:16 (KJV)",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "1 Peter 5:7 (KJV)",
    text: "Casting all your care upon him; for he careth for you.",
  },
  {
    reference: "Philippians 4:13 (KJV)",
    text: "I can do all things through Christ which strengtheneth me.",
  },
];

function ContactNumbers() {
  return (
    <div className="ipl-contact-numbers">
      {contacts.map((contact) => (
        <a
          href={`https://wa.me/${contact.link}`}
          target="_blank"
          rel="noreferrer"
          key={contact.link}
        >
          <MessageCircle size={17} />
          <span>{contact.number}</span>
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

function BankAccountCard({ name, account, mobile, number }) {
  return (
    <article className="ipl-bank-card">
      <div className="ipl-bank-card-top">
        <div className="ipl-bank-icon">
          <Landmark size={22} />
        </div>
        <span>BANK ACCOUNT {number}</span>
      </div>

      <h3>{name}</h3>

      <div className="ipl-account-number">
        <span>ACCOUNT NUMBER</span>
        <strong>{account}</strong>
      </div>

      <div className="ipl-account-info-grid">
        <div>
          <span>IFSC CODE</span>
          <strong>SBIN0013074</strong>
        </div>
        <div>
          <span>SWIFT CODE</span>
          <strong>SBININBB473</strong>
        </div>
        <div>
          <span>BRANCH CODE</span>
          <strong>13074</strong>
        </div>
        <div>
          <span>MICR</span>
          <strong>632002100</strong>
        </div>
      </div>

      <div className="ipl-bank-branch">
        <MapPin size={17} />
        <span>Katpadi Branch, Vellore, Tamil Nadu, India</span>
      </div>

      <a href={`tel:${mobile}`} className="ipl-bank-phone">
        <Phone size={16} />
        {mobile}
      </a>
    </article>
  );
}

function TransferCard({ name, mobile, spouse = false }) {
  return (
    <article className="ipl-transfer-card">
      <div className="ipl-transfer-icon">
        <Globe size={23} />
      </div>

      <span className="ipl-card-label">TRANSFER RECIPIENT</span>
      <h3>{name}</h3>

      {spouse && (
        <p className="ipl-transfer-relation">
          W/O - Pranaya Ranjan Pani
        </p>
      )}

      <div className="ipl-transfer-address">
        <MapPin size={18} />
        <p>
          No. 18, 3rd Main Road, Bharathinagar, 3rd Cross,
          Dharapadavedu, Katpadi, Vellore - 632007, Tamil Nadu
          State, India.
        </p>
      </div>

      <a href={`tel:${mobile}`} className="ipl-bank-phone">
        <Phone size={16} />
        {mobile}
      </a>
    </article>
  );
}

export default function Contact() {
  return (
    <>
      {/* <SEO
        title="Contact Us | International Prayer Line – GOD’S FAMILY"
        description="Contact International Prayer Line – GOD’S FAMILY for prayer support, spiritual encouragement, fellowship and ministry enquiries."
        path="/contact-us"
        image="/images/logo.jpg"
      /> */}

      <main className="ipl-contact-page">
        {/* CONTACT INTRODUCTION AND FORM */}
        <section className="ipl-contact-top">
          <div className="ipl-container ipl-contact-top-layout">
            <aside className="ipl-contact-intro">
              <span className="ipl-contact-badge">
                INTERNATIONAL PRAYER LINE – GOD’S FAMILY
              </span>

              <h1>CONTACT US</h1>

              <h2>We Are Here to Pray With You – You Are Not Alone!</h2>

              <blockquote>
                “Call unto me, and I will answer thee, and shew thee great and
                mighty things, which thou knowest not.”
                <strong> — Jeremiah 33:3 (KJV)</strong>
              </blockquote>

              <div className="ipl-contact-invitation">
                <strong>KINDLY CONTACT US</strong>

                <p>
                  Are you suffering from sickness, pain, family problems,
                  childlessness, fear, spiritual struggles or difficult
                  circumstances? Are you longing for healing, a Baby Blessing,
                  Children Blessing, deliverance or peace and unity in your
                  family?
                </p>

                <p>
                  Whatever your situation may be, do not lose hope. GOD’S
                  FAMILY MINISTRY warmly welcomes you. We are here to listen,
                  encourage you and pray with you through personal prayer,
                  telephone prayer, online prayer and fasting prayer programmes.
                </p>

                <p>
                  You can reach us through phone calls, WhatsApp, email and our
                  website. We also arrange hospital and home visits for sick
                  and bedridden people, subject to availability.
                </p>

                <p className="ipl-form-intro-title">
                  KINDLY FILL THIS CONTACT FORM
                </p>
              </div>

              <div className="ipl-contact-info">
                <div className="ipl-contact-info-item">
                  <div className="ipl-contact-info-icon">
                    <Phone size={21} />
                  </div>
                  <div>
                    <h3>WhatsApp / Phone</h3>
                    {contacts.map((contact) => (
                      <a
                        key={contact.link}
                        href={`tel:+${contact.link}`}
                      >
                        {contact.number}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="ipl-contact-info-item">
                  <div className="ipl-contact-info-icon">
                    <Mail size={21} />
                  </div>
                  <div>
                    <h3>Email</h3>
                    <a href="mailto:godsfamily2000@gmail.com">
                      godsfamily2000@gmail.com
                    </a>
                    <a href="mailto:godsfamily2001@gmail.com">
                      godsfamily2001@gmail.com
                    </a>
                  </div>
                </div>

                <div className="ipl-contact-info-item">
                  <div className="ipl-contact-info-icon">
                    <Globe size={21} />
                  </div>
                  <div>
                    <h3>Website and Social Media</h3>
                    <p>
                      You may also contact us through our website, Facebook and
                      Instagram.
                    </p>
                  </div>
                </div>

                <div className="ipl-contact-info-item">
                  <div className="ipl-contact-info-icon">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <h3>Postal and Courier Address</h3>
                    <p>
                      GOD’S FAMILY INDIA, At – Indira Super Speciality Hospital,
                      Near Silk Mill Bus Stop, Gandhinagar, Katpadi Road,
                      Vellore, Tamil Nadu State – 632006.
                    </p>
                  </div>
                </div>

                <div className="ipl-contact-info-item">
                  <div className="ipl-contact-info-icon">
                    <Church size={21} />
                  </div>
                  <div>
                    <h3>GOD’S FAMILY MINISTRY</h3>
                    <p>Serving God by Serving His People</p>
                    <p>
                      We Love, We Care, We Share and We Pray for the Families
                      of the World.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            <div className="ipl-contact-form-wrap">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* WE PRAY FOR */}
        <section className="ipl-section ipl-prayer-needs">
          <div className="ipl-container">
            <div className="ipl-section-heading">
              <span className="ipl-eyebrow">YOU ARE NOT ALONE</span>
              <h2>WE PRAY FOR</h2>
              <p>
                Whatever your need or situation, we are ready to stand with you
                in prayer and faith.
              </p>
              <span className="ipl-heading-line" />
            </div>

            <div className="ipl-prayer-needs-grid">
              {prayerNeeds.map((need, index) => (
                <article className="ipl-prayer-need-card" key={index}>
                  <div className="ipl-prayer-need-icon">
                    <Heart size={21} />
                  </div>
                  <p>{need}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GOD'S WORD – OUR HOPE */}
        <section className="ipl-section ipl-scripture-section">
          <div className="ipl-container">
            <div className="ipl-section-heading">
              <span className="ipl-eyebrow">FAITH AND ENCOURAGEMENT</span>
              <h2>GOD’S WORD – OUR HOPE</h2>
              <span className="ipl-heading-line" />
            </div>

            <div className="ipl-scripture-grid">
              {hopeVerses.map((verse, index) => (
                <article className="ipl-scripture-card" key={verse.reference}>
                  <span className="ipl-scripture-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <BookOpen size={24} />
                  <h3>{verse.reference}</h3>
                  <p>“{verse.text}”</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MEDICAL CARE NOTICE */}
        <section className="ipl-medical-section">
          <div className="ipl-container">
            <div className="ipl-medical-notice">
              <div className="ipl-medical-icon">
                <ShieldCheck size={26} />
              </div>
              <div>
                <h3>Important Health Advisory</h3>
                <p>
                  Prayer support is not a substitute for medical treatment or
                  emergency care. Please continue appropriate medical care and
                  seek urgent professional help when needed.
                </p>
                <p>
                  As Jesus Christ said in Matthew 9:12 (KJV): “But when Jesus
                  heard that, he said unto them, They that be whole need not a
                  physician, but they that are sick.”
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DONATION INFORMATION */}
        <section className="ipl-section ipl-donation-section">
          <div className="ipl-container">
            <div className="ipl-section-heading">
              <span className="ipl-eyebrow">BE A BLESSING</span>
              <h2>Support GOD’S FAMILY Ministry</h2>
              <p>
                We humbly request your generous prayers and financial support
                for GOD’S FAMILY MINISTRY. Your cheerful donations help us
                spread the Gospel of Jesus Christ, support poor and needy
                families, care for vulnerable people, and extend God's love and
                compassion to the suffering.
              </p>
              <span className="ipl-heading-line" />
            </div>

            <div className="ipl-upi-card">
              <div className="ipl-upi-icon">
                <Smartphone size={29} />
              </div>
              <div className="ipl-upi-content">
                <span className="ipl-card-label">QUICK DONATION</span>
                <h3>Donate Through UPI</h3>
                <p>GPay / PhonePe / Paytm</p>

                <div className="ipl-upi-numbers">
                  <a href="tel:+918754054789">
                    <Phone size={16} /> +91 87540 54789
                  </a>
                  <a href="tel:+919677486631">
                    <Phone size={16} /> +91 96774 86631
                  </a>
                </div>
              </div>
            </div>

            <div className="ipl-subsection-heading">
              <span className="ipl-eyebrow">BANKING DETAILS</span>
              <h2>Direct Bank Transfer</h2>
              <p>Select the recipient's account for bank transfers.</p>
            </div>

            <div className="ipl-bank-grid">
              <BankAccountCard
                number="01"
                name="Pranaya Ranjan Pani P"
                account="33321029851"
                mobile="+918754054789"
              />
              <BankAccountCard
                number="02"
                name="Christadasi Pani"
                account="20270942294"
                mobile="+919677486631"
              />
            </div>

            <div className="ipl-subsection-heading ipl-international-heading">
              <span className="ipl-eyebrow">INTERNATIONAL DONATIONS</span>
              <h2>Western Union & MoneyGram</h2>
              <p>Recipient details for international money transfers.</p>
            </div>

            <div className="ipl-transfer-grid">
              <TransferCard
                name="Pranaya Ranjan Pani"
                mobile="+918754054789"
              />
              <TransferCard
                name="Christadasi Pani"
                mobile="+919677486631"
                spouse
              />
            </div>

            <div className="ipl-donation-thankyou">
              <HeartHandshake size={34} />
              <h3>Thank You for Your Love, Prayers and Generous Support!</h3>
              <p>
                May the Almighty GOD be with you always and bless you more.
                Amen.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT CLOSING */}
        <section className="ipl-contact-closing">
          <div className="ipl-container">
            <HeartHandshake size={39} />
            <h2>WE LOVE, WE CARE, WE SHARE AND WE PRAY.</h2>
            <p>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE</p>
            <strong>INTERNATIONAL PRAYER LINE – THE UNIVERSAL FAMILY</strong>
          </div>
        </section>
      </main>
    </>
  );
}

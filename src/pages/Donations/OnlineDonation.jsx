
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  HeartHandshake,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
  Globe2,
  Phone,
  HandHeart,
  ArrowUpRight,
} from "lucide-react";

// import SEO from "../../components/common/SEO";
import "./OnlineDonation.css";

const contacts = [
  { number: "+91 87540 54789", link: "918754054789" },
  { number: "+91 96774 86631", link: "919677486631" },
  { number: "+91 81240 13328", link: "918124013328" },
  { number: "+91 87546 85724", link: "918754685724" },
];

const activities = [
  {
    number: "01",
    title: "Prayer and Counselling Ministry",
    description:
      "Supporting prayer meetings, fasting prayer programmes and spiritual encouragement.",
  },
  {
    number: "02",
    title: "Evangelism Ministry",
    description:
      "Sharing the Gospel through village outreach, Gospel literature and digital platforms.",
  },
  {
    number: "03",
    title: "Follow-Up Ministry",
    description:
      "Encouraging new believers through prayer, Bible study and fellowship.",
  },
  {
    number: "04",
    title: "Soul Winning Ministry",
    description:
      "Sharing the message of salvation through Jesus Christ.",
  },
  {
    number: "05",
    title: "Discipleship Ministry",
    description:
      "Supporting biblical teaching and spiritual growth.",
  },
  {
    number: "06",
    title: "Church Planting Ministry",
    description:
      "Encouraging the establishment and development of places of worship.",
  },
  {
    number: "07",
    title: "Sunday School Ministry",
    description:
      "Supporting Bible learning and spiritual programmes for children.",
  },
  {
    number: "08",
    title: "Love and Compassion Ministry",
    description:
      "Extending appropriate assistance to poor, needy, disabled, sick, widowed, orphaned and disadvantaged people.",
  },
  {
    number: "09",
    title: "Meetings and Programmes",
    description:
      "Supporting prayer gatherings, worship meetings, Bible studies and special spiritual programmes.",
  },
];

const donationMethods = [
  {
    number: "01",
    icon: Landmark,
    title: "Internet Banking",
    description:
      "Use your bank's official internet banking facility to transfer your contribution to the ministry's verified bank account.",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile Banking",
    description:
      "Use your bank's official mobile banking application to make a contribution conveniently from your mobile phone.",
  },
  {
    number: "03",
    icon: MonitorSmartphone,
    title: "UPI and Digital Payments",
    description:
      "Where officially available and authorised by the ministry, use UPI or other approved digital payment methods.",
  },
];

const donorInstructions = [
  "Always verify the beneficiary name and payment details before transferring money.",
  "Make payments only to the officially confirmed bank account or authorised payment facility of GOD'S FAMILY.",
  "Never transfer money to a personal account unless its authorised status has been independently confirmed by the ministry.",
  "Do not share your ATM PIN, internet banking password, UPI PIN, OTP or other confidential banking information with anyone.",
  "Do not approve an unexpected payment request or collect request simply to send a donation.",
  "Keep your transaction reference number and payment confirmation.",
  "Inform the ministry after completing your contribution.",
  "Contact your bank immediately if you notice an unauthorised transaction or suspect fraud.",
];

const scriptures = [
  {
    reference: "2 Corinthians 9:7",
    verse:
      "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "2 Corinthians 9:8",
    verse:
      "And God is able to make all grace abound toward you; that ye, always having all sufficiency in all things, may abound to every good work:",
  },
  {
    reference: "Proverbs 11:25",
    verse:
      "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
  },
  {
    reference: "Acts 20:35",
    verse:
      "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Hebrews 13:16",
    verse:
      "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "1 Chronicles 29:14",
    verse:
      "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Philippians 4:19",
    verse:
      "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
  {
    reference: "Proverbs 3:9",
    verse:
      "Honour the LORD with thy substance, and with the firstfruits of all thine increase:",
  },
];

const bankAccounts = [
  {
    title: "Bank Account 1",
    accountName: "Pranaya Ranjan Pani P",
    accountNumber: "33321029851",
    mobile: "+91 87540 54789",
  },
  {
    title: "Bank Account 2",
    accountName: "CHRISTADASI PANI",
    accountNumber: "20270942294",
    mobile: "+91 96774 86631",
  },
];

const emails = [
  "godsfamily2000@gmail.com",
  "godsfamily2001@gmail.com",
];

const transferAccounts = [
  {
    title: "Western Union / MoneyGram – Account 1",
    name: "Pranaya Ranjan Pani",
    mobile: "+91 87540 54789",
  },
  {
    title: "Western Union / MoneyGram – Account 2",
    name: "CHRISTADASI PANI",
    relation: "W/O – Pranaya Ranjan Pani",
    mobile: "+91 96774 86631",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="od-section-heading">
      {eyebrow && <span className="od-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="od-heading-line" />
    </div>
  );
}

function ContactLinks() {
  return (
    <div className="od-contact-links">
      {contacts.map((contact) => (
        <a
          href={`https://wa.me/${contact.link}`}
          target="_blank"
          rel="noreferrer"
          key={contact.link}
        >
          <MessageCircle size={17} />
          {contact.number}
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

function OnlineDonation() {
  return (
    <>
      {/* <SEO
        title="Online Donations"
        description="Support INTERNATIONAL PRAYER LINE – GOD'S FAMILY through voluntary donations and help us continue our Christian ministry activities."
        path="/online-donation"
        image="/images/logo.jpg"
      /> */}

      <main className="od-page">

        {/* HERO */}
        <section className="od-hero">
          <div className="od-container od-hero-inner">
            <div className="od-hero-content">
              <span className="od-hero-kicker">
               INTERNATIONAL PRAYER LINE
              </span>

              <h1>
                ONLINE <span>DONATIONS</span>
              </h1>

              <h2>
                Support the Ministry. Share God's Love.
              </h2>

              <p>
                Your voluntary support can help us continue serving God by
                serving His people through prayer, evangelism, discipleship
                and compassionate ministry.
              </p>

              <a href="#donation-methods" className="od-primary-button">
                Explore Donation Methods
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="od-hero-visual">
              <div className="od-hero-visual-circle">
                <HeartHandshake size={66} strokeWidth={1.4} />
              </div>
              <strong>GIVE WITH LOVE</strong>
              <span>SERVE WITH FAITH</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="od-introduction od-section-space">
          <div className="od-container od-intro-layout">
            <div className="od-intro-aside">
              <div className="od-intro-aside-icon">
                <HandHeart size={38} />
              </div>
              <span>GIVING WITH A PURPOSE</span>
              <h3>Serving God by Serving His People</h3>
              <p>
                Your prayers, encouragement and voluntary support are valued.
              </p>
            </div>

            <div className="od-intro-content">
              <span className="od-eyebrow">INTRODUCTION</span>
              <h2>Be a Part of the Work of GOD'S FAMILY</h2>

              <p>
                INTERNATIONAL PRAYER LINE – GOD'S FAMILY is a Christian
                ministry dedicated to serving God by serving His people
                through prayer, evangelism, spiritual counselling,
                discipleship, church development and love and compassion
                activities.
              </p>

              <p>
                Our mission is to share the Gospel of Jesus Christ, pray for
                suffering individuals and families, encourage people in
                difficult circumstances and extend appropriate support to
                the poor, needy and disadvantaged.
              </p>

              <p>
                To continue and strengthen these ministry activities, we
                welcome the voluntary contributions of individuals, families,
                churches, Christian organisations, prayer partners and
                well-wishers who wish to participate in our mission.
              </p>

              <p>
                With the convenience of modern banking facilities, you can
                support GOD'S FAMILY through online banking and mobile
                banking from your home or any location.
              </p>

              <p>
                Your generous support, offered willingly and cheerfully,
                can help us continue our ministry activities and reach more
                people with the love and message of Jesus Christ.
              </p>
            </div>
          </div>
        </section>

        {/* WHY ONLINE DONATION */}
        <section className="od-why-section od-section-space">
          <div className="od-container">
            <SectionHeading
              eyebrow="WHY MAKE AN ONLINE DONATION?"
              title="A Convenient Way to Support the Ministry"
              description="Online donations provide a convenient way to contribute towards the ministry without visiting a bank or sending a physical cheque or demand draft."
            />

            <div className="od-why-content">
              <Wallet size={35} />
              <p>
                You may use your bank's authorised digital banking facilities
                to make a contribution after obtaining and verifying the
                official payment details directly from GOD'S FAMILY.
              </p>
            </div>
          </div>
        </section>

        {/* MINISTRY ACTIVITIES */}
        <section className="od-activities-section od-section-space">
          <div className="od-container">
            <SectionHeading
              eyebrow="YOUR VOLUNTARY SUPPORT"
              title="Help Us Continue These Ministry Activities"
              description="Your support may help us continue the following activities and serve people with love, prayer and compassion."
            />

            <div className="od-activities-grid">
              {activities.map((activity) => (
                <article className="od-activity-card" key={activity.number}>
                  <span className="od-card-number">{activity.number}</span>
                  <div className="od-activity-icon">
                    <Heart size={20} />
                  </div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DONATION METHODS */}
        <section
          className="od-methods-section od-section-space"
          id="donation-methods"
        >
          <div className="od-container">
            <SectionHeading
              eyebrow="METHODS OF ONLINE DONATION"
              title="Choose a Convenient Digital Payment Method"
              description="You may make a voluntary contribution through the following banking facilities, subject to the services provided by your bank and the payment methods officially accepted by the ministry."
            />

            <div className="od-methods-grid">
              {donationMethods.map((method) => {
                const Icon = method.icon;

                return (
                  <article className="od-method-card" key={method.number}>
                    <span className="od-card-number">{method.number}</span>
                    <div className="od-method-icon">
                      <Icon size={29} />
                    </div>
                    <h3>{method.title}</h3>
                    <p>{method.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="od-important-notice">
              <ShieldCheck size={25} />
              <div>
                <strong>IMPORTANT PAYMENT NOTICE</strong>
                <p>
                  Please contact GOD'S FAMILY to obtain the current and
                  verified bank account or digital payment details before
                  transferring any money. Do not rely on payment details
                  received from unverified individuals or unofficial sources.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* QR PAYMENT */}
        <section className="od-qr-section od-section-space">
          <div className="od-container">
            <SectionHeading
              eyebrow="DIGITAL PAYMENT"
              title="Online UPI Donation"
              description="Use the ministry's authorised QR payment facility only after verifying the beneficiary details."
            />

            <div className="od-qr-grid">
              <article className="od-qr-card">
                <span className="od-qr-label">ONLINE DONATION – ACCOUNT 1</span>
                <h3>GOD'S FAMILY</h3>
                <div className="od-qr-image">
                  <img
                    src="/images/online-donation-upi.jpeg"
                    alt="Online donation UPI QR code for account 1"
                  />
                </div>
                <a href="tel:+918754054789">
                  <Phone size={16} />
                  +91 87540 54789
                </a>
              </article>

              <article className="od-qr-card">
                <span className="od-qr-label">ONLINE DONATION – ACCOUNT 2</span>
                <h3>GOD'S FAMILY</h3>
                <div className="od-qr-image">
                  <img
                    src="/images/online-donation-upi-2.jpeg"
                    alt="Online donation UPI QR code for account 2"
                  />
                </div>
                <a href="tel:+919677486631">
                  <Phone size={16} />
                  +91 96774 86631
                </a>
              </article>
            </div>

            <p className="od-qr-note">
              Before making a payment, verify the displayed beneficiary name
              and payment details. Never share your UPI PIN or OTP.
            </p>
          </div>
        </section>

        {/* DONOR SAFETY */}
        <section className="od-safety-section od-section-space">
          <div className="od-container od-safety-layout">
            <div className="od-safety-intro">
              <span className="od-eyebrow">DONOR PROTECTION</span>
              <h2>Important Instructions for Donors</h2>
              <p>
                To ensure the safety and proper handling of your contribution,
                kindly remember these important instructions.
              </p>

              <div className="od-safety-symbol">
                <LockKeyhole size={43} />
                <strong>PAY SAFELY</strong>
              </div>
            </div>

            <div className="od-safety-list">
              {donorInstructions.map((instruction, index) => (
                <div className="od-safety-item" key={instruction}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="od-container">
            <div className="od-safety-footer">
              <ShieldCheck size={22} />
              <p>
                Your trust is valuable to us. We encourage every donor to make
                contributions through safe, verified and authorised payment
                channels.
              </p>
            </div>
          </div>
        </section>

        {/* TRANSPARENCY */}
        <section className="od-transparency-section od-section-space">
          <div className="od-container od-transparency-layout">
            <div className="od-transparency-icon">
              <ShieldCheck size={45} />
            </div>

            <div>
              <span className="od-eyebrow">HONESTY AND ACCOUNTABILITY</span>
              <h2>Transparency and Responsible Use of Donations</h2>

              <p>
                GOD'S FAMILY recognises that every contribution is entrusted
                to the ministry in good faith.
              </p>
              <p>
                We seek to use donations responsibly for genuine ministry
                activities and purposes, subject to applicable laws, available
                resources and the ministry's authorised financial arrangements.
              </p>
              <p>
                We value honesty, accountability, proper records and
                responsible stewardship.
              </p>
              <p>
                Where a donor wishes to support a particular activity, we
                encourage the donor to communicate that preference to the
                ministry in advance. Any designated contribution will be
                handled according to the ministry's confirmed arrangements
                and applicable requirements.
              </p>
            </div>
          </div>
        </section>

        {/* THANK YOU */}
        <section className="od-thankyou-section od-section-space">
          <div className="od-container od-thankyou-inner">
            <div className="od-thankyou-icon">
              <HeartHandshake size={43} />
            </div>
            <span className="od-eyebrow">WITH GRATITUDE</span>
            <h2>A Heartfelt Thank You to Our Donors</h2>
            <h3>Dear Donors, Prayer Partners and Well-Wishers,</h3>

            <p>
              We sincerely appreciate your love, kindness, generosity and
              encouragement towards GOD'S FAMILY MINISTRY.
            </p>
            <p>
              Your voluntary contribution is a meaningful expression of your
              willingness to participate in serving humanity and supporting
              Christian ministry activities.
            </p>
            <p>
              We do not measure generosity by the amount contributed. Every
              gift offered willingly and cheerfully is appreciated.
            </p>
            <p>
              Your support can help us continue praying for suffering
              families, sharing the Gospel, encouraging believers and
              extending compassionate assistance to people in need.
            </p>
            <p>
              Thank you for standing with us in faith, prayer, love and
              service. May the Lord guide you and your family in every step
              of life.
            </p>
          </div>
        </section>

        {/* SCRIPTURES */}
        <section className="od-scriptures-section od-section-space">
          <div className="od-container">
            <SectionHeading
              eyebrow="HOLY BIBLE VERSES – GENEROSITY AND GIVING"
              title="What the Bible Teaches About Giving"
              description="Selected Bible verses from the King James Version (KJV)."
            />

            <div className="od-scriptures-grid">
              {scriptures.map((scripture, index) => (
                <article className="od-scripture-card" key={scripture.reference}>
                  <span className="od-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <BookOpen size={21} />
                  <h3>{scripture.reference}</h3>
                  <p>“{scripture.verse}”</p>
                  <span className="od-scripture-version">KJV</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DONOR PRAYER */}
        <section className="od-prayer-section od-section-space">
          <div className="od-container">
            <div className="od-prayer-card">
              <div className="od-prayer-icon">
                <Heart size={30} />
              </div>
              <span className="od-eyebrow">A PRAYER OF GRATITUDE</span>
              <h2>Our Prayer for Our Donors and Supporters</h2>

              <div className="od-prayer-text">
                <p>Heavenly Father,</p>
                <p>
                  We thank You for every person who supports GOD'S FAMILY
                  through prayer, encouragement, voluntary contributions and
                  compassionate service.
                </p>
                <p>
                  Lord, bless every donor and supporter. You know their
                  families, their responsibilities, their needs and their
                  circumstances. Grant them wisdom, strength, peace and
                  guidance in every area of their lives.
                </p>
                <p>
                  Bless the resources entrusted to this ministry. Give us
                  wisdom to use every contribution honestly, carefully and
                  responsibly for the purposes for which it is received.
                </p>
                <p>
                  May our ministry activities bring encouragement to the
                  suffering, hope to the discouraged, spiritual growth to
                  believers and glory to Your holy name.
                </p>
                <p>Teach us to give cheerfully, serve humbly and love sincerely.</p>
                <p>
                  In the precious name of our Lord and Saviour Jesus Christ,
                  we pray. Amen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SUPPORT INVITATION */}
        <section className="od-invitation-section">
          <div className="od-container od-invitation-inner">
            <span className="od-eyebrow">
              YOUR GENEROSITY MAKES A DIFFERENCE
            </span>
            <h2>Support GOD'S FAMILY Ministry</h2>
            <h3>Dear Friends and Well-Wishers,</h3>

            <p>
              We warmly invite you to support GOD'S FAMILY through voluntary
              online donations.
            </p>
            <p>
              Your contribution can help us continue our mission of prayer,
              evangelism, discipleship, church development, children's ministry
              and compassionate service.
            </p>
            <p>
              Every contribution is appreciated, and every donor is treated
              with respect and gratitude.
            </p>

            <p className="od-voluntary-note">
              All donations are voluntary. No spiritual blessing, healing or
              particular outcome is promised in exchange for financial
              contributions.
            </p>

            <p>
              For verified bank details, authorised digital payment information
              and donation-related enquiries, kindly contact us directly.
            </p>

            <a href="#donation-contact" className="od-primary-button">
              Contact the Ministry
              <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* BANK DETAILS */}
        <section className="od-bank-section od-section-space">
          <div className="od-container">
            <SectionHeading
              eyebrow="DONATION AND REMITTANCE INFORMATION"
              title="Bank Transaction Details"
              description="Please independently verify the beneficiary and all payment details with the ministry before making a transfer."
            />

            <div className="od-bank-warning">
              <ShieldCheck size={23} />
              <p>
                Confirm that these account details are current and authorised
                before transferring funds. Never rely on an unverified payment
                instruction.
              </p>
            </div>

            <div className="od-bank-grid">
              {bankAccounts.map((account) => (
                <article className="od-bank-card" key={account.accountNumber}>
                  <div className="od-bank-card-heading">
                    <Landmark size={23} />
                    <span>{account.title}</span>
                  </div>

                  <h3>{account.accountName}</h3>

                  {[
                    ["Bank", "State Bank of India (SBI)"],
                    ["Account Number", account.accountNumber],
                    ["IFSC Code", "SBIN0013074"],
                    ["SWIFT Code", "SBININBB473"],
                    ["Branch Code", "13074"],
                    ["MICR", "632002100"],
                    ["CIF Number", "86955694425"],
                    ["Branch", "Katpadi Branch, Vellore, Tamil Nadu, India"],
                    ["Mobile Number", account.mobile],
                  ].map(([label, value]) => (
                    <div className="od-bank-detail" key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </article>
              ))}
            </div>

            {/* WESTERN UNION / MONEYGRAM */}
            <div className="od-remittance-section">
              <div className="od-remittance-heading">
                <Globe2 size={23} />
                <h3>Western Union / MoneyGram Details</h3>
              </div>

              <div className="od-remittance-grid">
                {transferAccounts.map((person) => (
                  <article className="od-remittance-card" key={person.title}>
                    <h4>{person.title}</h4>
                    <h3>{person.name}</h3>
                    {person.relation && <p>{person.relation}</p>}

                    <div className="od-remittance-address">
                      <MapPin size={18} />
                      <span>
                        No. 18, 3rd Main Road, Bharathinagar, 3rd Cross,
                        Dharapadavedu, Katpadi, Vellore – 632007, Tamil Nadu
                        State, India.
                      </span>
                    </div>

                    <a href={`tel:${person.mobile.replace(/\s/g, "")}`}>
                      <Phone size={16} />
                      {person.mobile}
                    </a>
                  </article>
                ))}
              </div>
            </div>

            <div className="od-traditional-note">
              <CheckCircle2 size={21} />
              <p>
                Donations may also be sent through DD, cheque or money order
                after contacting the ministry to confirm the current payee
                name and postal details.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
      
<section
  className="od-contact-section od-section-space"
  id="donation-contact"
>
  <div className="od-container">
    <SectionHeading
      eyebrow="WE ARE HERE TO CONNECT WITH YOU"
      title="Contact Us for Online Donation Details"
      description="Please contact INTERNATIONAL PRAYER LINE – GOD'S FAMILY directly for verified bank details, authorised digital payment information and donation-related enquiries."
    />

    <div className="od-contact-card">
      <div className="od-contact-header">
        <div className="od-contact-logo">
          <HeartHandshake size={30} />
        </div>

        <div className="od-contact-brand">
          <h3>INTERNATIONAL PRAYER LINE</h3>
          <p>GOD'S FAMILY – THE UNIVERSAL FAMILY</p>
          <span>Founder and President: Pastor P. R. Pani</span>
        </div>
      </div>

      <div className="od-contact-body">
        <div className="od-contact-group">
          <h4>
            <MessageCircle size={19} />
            Mobile / WhatsApp
          </h4>

          <ContactLinks />
        </div>

        <div className="od-contact-group">
          <h4>
            <Mail size={19} />
            Email Address
          </h4>

          <div className="donation-contact-emails">
            {emails.map((email) => (
              <a key={email} href={`mailto:${email}`}>
                <Mail size={17} />
                <span>{email}</span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="od-contact-address">
          <h4>
            <MapPin size={19} />
            Postal Address
          </h4>

          <p>
            GOD'S FAMILY INDIA, At – Indira Super Speciality Hospital,
            Near Silk Mill Bus Stop, Gandhinagar, Katpadi Road,
            Vellore, Tamil Nadu State – 632006.
          </p>
        </div>
      </div>

      <div className="od-contact-motto">
        WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF
        THE WORLD.
      </div>
    </div>
  </div>
</section>

        {/* FINAL MESSAGE */}
        <section className="od-final-section">
          <div className="od-container od-final-inner">
            <HeartHandshake size={42} />
            <span className="od-eyebrow">INTERNATIONAL PRAYER LINE</span>
            <h2>SERVING GOD BY SERVING HIS PEOPLE</h2>

            <p>
              YOUR GENEROSITY HELPS US CONTINUE OUR MISSION. YOUR PRAYERS
              ENCOURAGE US. YOUR LOVE INSPIRES US TO SERVE.
            </p>

            <div className="od-final-divider" />

            <p className="od-final-blessing">
              Together, let us share God's love, care for those in need and
              bring hope to families around the world.
            </p>

            <strong>
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF
              THE WORLD.
            </strong>
          </div>
        </section>

      </main>
    </>
  );
}

export default OnlineDonation;

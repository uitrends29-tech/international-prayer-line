import { useState } from "react";
import {
  HeartHandshake,
  HandHeart,
  BookOpen,
  Landmark,
  Globe2,
  Smartphone,
  UserRound,
  ShieldCheck,
  CheckCircle2,
  Send,
  Heart,
  MessageCircle,
  Mail,
  MapPin,
  Gift,
} from "lucide-react";
// import SEO from "../../components/common/SEO";
import "./DonationForm.css";
import DonationInformation from "./DonationInformation";

const purposes = [
  "General Donation",
  "Prayer and Counselling Ministry",
  "Evangelism Ministry",
  "Follow-Up Ministry",
  "Soul Winning Ministry",
  "Discipleship Ministry",
  "Church Planting Ministry",
  "Sunday School Programmes",
  "Love and Compassion Ministry",
  "Meetings and Programmes",
  "Other",
];

const indianOptions = [
  "Monthly 300/- Rupees",
  "Monthly 500/- Rupees",
  "Monthly 1,000/- Rupees",
  "Quarterly 1,500/- Rupees",
  "Quarterly 3,000/- Rupees",
  "Yearly 6,000/- Rupees",
  "Yearly 12,000/- Rupees",
  "Prayer Tower Building 10,000/- Rs.",
  "Church Building 10,000/- Rs.",
  "Missionary Support 5000/- Rs.",
  "Gospel Preaching 3,000/- Rupees",
  "Support Poor Children 5000/- Rs.",
];

const internationalOptions = [
  "Baby Blessing (Gift of Child) Monthly $50",
  "Children Blessing - Monthly $50",
  "Family Blessing - Monthly $100",
  "General Donation - Monthly $50",
  "General Donation - Quarterly $150",
  "General Donation - Yearly $600",
  "Thanks Giving Offering - $100",
  "Prayer Tower Building - $500",
  "Church Building - $500",
  "Missionary Support Monthly - $100",
  "Gospel Preaching Monthly - $100",
  "Support Orphan Children Monthly - $100",
  "Support Disabled Children Monthly - $100",
  "Support Lepers Family Monthly - $100",
];

const initialForm = {
  fullName: "",
  fatherName: "",
  spouseName: "",
  age: "",
  occupation: "",
  stateCountry: "",
  permanentAddress: "",
  mobile: "",
  email: "",
  prayerRequest: "",
};

const bankAccounts = [
  {
    name: "Pranaya Ranjan Pani P",
    account: "33321029851",
    mobile: "+918754054789",
    westernName: "Pranaya Ranjan Pani",
    relation: "",
  },
  {
    name: "CHRISTADASI PANI",
    account: "20270942294",
    mobile: "+919677486631",
    westernName: "CHRISTADASI PANI",
    relation: "W/O - Pranaya Ranjan Pani",
  },
];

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
    reference: "2 Corinthians 9:7 (KJV)",
    verse:
      "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "Proverbs 19:17 (KJV)",
    verse:
      "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Luke 6:38 (KJV)",
    verse:
      "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
  },
  {
    reference: "Acts 20:35 (KJV)",
    verse:
      "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Proverbs 11:25 (KJV)",
    verse:
      "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
  },
  {
    reference: "1 Chronicles 29:14 (KJV)",
    verse:
      "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Hebrews 13:16 (KJV)",
    verse:
      "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "2 Corinthians 9:8 (KJV)",
    verse:
      "And God is able to make all grace abound toward you; that ye, always having all sufficiency in all things, may abound to every good work:",
  },
];

const contacts = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="df-section-heading">
      {Icon && (
        <span className="df-section-icon">
          <Icon size={22} />
        </span>
      )}
      <div>
        {eyebrow && <span className="df-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function DonationFormFields() {
  const [residency, setResidency] = useState("india");
  const [form, setForm] = useState(initialForm);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const options = residency === "india" ? indianOptions : internationalOptions;

  const update = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSuccess("");
    setError("");
  };

  const handleOptionChange = (option) => {
    setSelectedOptions((previous) =>
      previous.includes(option)
        ? previous.filter((item) => item !== option)
        : [...previous, option],
    );
    setError("");
    setSuccess("");
  };

  const changeResidency = (type) => {
    setResidency(type);
    setForm({ ...initialForm });
    setSelectedOptions([]);
    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedOptions.length) {
      setError("Please select at least one donation option.");
      return;
    }

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/send-email.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "donation",
          residency,
          ...form,
          selectedOptions,
        }),
      });
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.message ||
            "Unable to submit your donation form. Please try again.",
        );
      }

      setSuccess(
        "Thank you for your voluntary contribution and support. Your details have been submitted successfully. May the Almighty God bless you and your family. Amen.",
      );
      setForm({ ...initialForm });
      setSelectedOptions([]);
    } catch (err) {
      console.error("Donation form error:", err);
      setError(
        err.message || "Unable to submit your donation form. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="df-form" onSubmit={handleSubmit}>
      <div className="df-residency" role="group" aria-label="Residency">
        <button
          type="button"
          className={residency === "india" ? "active" : ""}
          onClick={() => changeResidency("india")}
        >
          <Smartphone size={20} />
          <span>
            <strong>Indian Residency</strong>
            <small>Donation Form – INR</small>
          </span>
          {residency === "india" && <CheckCircle2 size={20} />}
        </button>
        <button
          type="button"
          className={residency === "international" ? "active" : ""}
          onClick={() => changeResidency("international")}
        >
          <Globe2 size={20} />
          <span>
            <strong>People Abroad</strong>
            <small>Donation Form – USD</small>
          </span>
          {residency === "international" && <CheckCircle2 size={20} />}
        </button>
      </div>

      <div className="df-form-block">
        <h3>
          <UserRound size={19} /> Personal Information
        </h3>
        <div className="df-fields">
          <label>
            Full Name *
            <input
              name="fullName"
              value={form.fullName}
              onChange={update}
              required
              placeholder="Write your full name"
            />
          </label>
          <label>
            Father Name *
            <input
              name="fatherName"
              value={form.fatherName}
              onChange={update}
              required
              placeholder="Write your father name"
            />
          </label>
          <label>
            Spouse Name
            <input
              name="spouseName"
              value={form.spouseName}
              onChange={update}
              placeholder="Your spouse name (if married)"
            />
          </label>
          <label>
            Age *
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={update}
              min="1"
              required
              placeholder="Write your age"
            />
          </label>
          <label>
            Occupation *
            <input
              name="occupation"
              value={form.occupation}
              onChange={update}
              required
              placeholder="Write your occupation"
            />
          </label>
          <label>
            State &amp; Country Name *
            <input
              name="stateCountry"
              value={form.stateCountry}
              onChange={update}
              required
              placeholder="Write your state and country"
            />
          </label>
          <label className="df-field-wide">
            Permanent Address *
            <textarea
              name="permanentAddress"
              value={form.permanentAddress}
              onChange={update}
              rows="3"
              required
              placeholder="Write your permanent address"
            />
          </label>
          <label>
            Mobile Number *
            <input
              type="tel"
              name="mobile"
              value={form.mobile}
              onChange={update}
              required
              placeholder="Write your mobile number"
            />
          </label>
          <label>
            Email ID {residency === "international" && "*"}
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              required={residency === "international"}
              placeholder="Write your email ID"
            />
          </label>
          <label className="df-field-wide">
            Prayer Request *
            <textarea
              name="prayerRequest"
              value={form.prayerRequest}
              onChange={update}
              rows="4"
              required
              placeholder="Write your prayer request in brief"
            />
          </label>
        </div>
      </div>

      <div className="df-form-block">
        <div className="df-options-heading">
          <div>
            <h3>
              <HandHeart size={19} /> Membership Subscription / Donation
            </h3>
            <p>Select one or more donation options.</p>
          </div>
          <span className="df-selected-count">
            {selectedOptions.length} Selected
          </span>
        </div>
        <div className="df-options-grid">
          {options.map((option) => (
            <label
              className={`df-option ${selectedOptions.includes(option) ? "selected" : ""}`}
              key={option}
            >
              <input
                type="checkbox"
                checked={selectedOptions.includes(option)}
                onChange={() => handleOptionChange(option)}
              />
              <CheckCircle2 size={17} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      {error && (
        <p className="df-error" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="df-success" role="status">
          {success}
        </p>
      )}
      <button className="df-submit" type="submit" disabled={sending}>
        {sending ? "Submitting..." : "Submit Donation Form"}{" "}
        {!sending && <Send size={18} />}
      </button>
      <p className="df-submit-note">
        Submitting this form informs the ministry about your contribution. It
        does not itself process a payment.
      </p>
    </form>
  );
}

function BankDetails() {
  return (
    <section className="df-bank-section">
      <SectionHeading
        eyebrow="AUTHORISED PAYMENT INFORMATION"
        title="Bank Details for Direct Transaction"
        description="You can send your donation or free-will offering through the following details."
        icon={Landmark}
      />
      <div className="df-bank-grid">
        {bankAccounts.map((account) => (
          <article className="df-bank-card" key={account.account}>
            <div className="df-bank-card-title">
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
              <div className="df-bank-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </article>
        ))}
      </div>
      <div className="df-western-grid">
        {bankAccounts.map((account) => (
          <article className="df-western-card" key={account.account}>
            <Globe2 size={22} />
            <h3>Western Union Money and MoneyGram Details</h3>
            <strong>{account.westernName}</strong>
            {account.relation && <p>{account.relation}</p>}
            <address>
              No. 18, 3rd Main Road Bharathinagar,
              <br />
              3rd Cross, Dharapadavedu, Katpadi,
              <br />
              Vellore-632007, Tamil Nadu State,
              <br />
              India.
            </address>
            <p>
              <strong>Mobile No.: {account.mobile}</strong>
            </p>
          </article>
        ))}
      </div>
      <p className="df-security-note">
        <ShieldCheck size={18} /> Please independently confirm the account
        holder's name, account number, IFSC and other required banking
        information before transferring funds. Never share your PIN, password or
        OTP.
      </p>
    </section>
  );
}

export default function DonationForm() {
  return (
    <>
      {/* <SEO title="Support Our Ministry" description="Support GOD’S FAMILY – The Universal Family and its prayer, evangelism and compassion ministries through your voluntary contributions." path="/donations/donation-form" image="/logo.png" /> */}
      <main className="df-page">
        <section
          className="df-top-layout df-container"
          id="donation-application"
        >
          <aside className="df-top-intro">
            <span className="df-eyebrow">
              INTERNATIONAL PRAYER LINE
            </span>
            <h1>KINDLY JOIN WITH US</h1>
            <p>
              To Share GOD’S Truth, Power, Glory, Holiness, Righteousness, Love,
              Care and Compassion and Message of Salvation and Eternal Hope to
              the Sick, Blind, Lepers, Beggars, Physically Challenged, Orphan,
              Childless Women, Fatherless, Motherless, Widow, Prisoner,
              Destitute, Persecuted, Rejected, Neglected, Backward, Downtrodden,
              Poor, Needy, Helpless and Broken-Hearted People and Families of
              The WORLD.
            </p>
            <p className="df-form-title">KINDLY FILL THIS DONATION FORM</p>
            <div className="df-top-support">
              <span className="df-eyebrow">SUPPORT OUR MINISTRY</span>
              <p>
                Thank you for considering a voluntary donation to GOD’S FAMILY
                MINISTRY. We appreciate your willingness to partner with us in
                prayer and in the work of Gospel proclamation, spiritual
                encouragement, and love and compassion.
              </p>
              <p>
                Your support helps us reach poor and needy families, children,
                widows, orphaned people and others who need care and
                encouragement.
              </p>
              <div className="df-top-note">
                <HeartHandshake size={21} />
                <div>
                  <strong>Every Contribution Matters</strong>
                  <p>
                    Become a blessing to someone in need through your prayers
                    and voluntary support.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <section className="df-form-section">
            <div className="df-form-intro">
              <span className="df-eyebrow">
                YOUR SUPPORT MAKES A DIFFERENCE
              </span>
              <h2>KINDLY FILL THIS DONATION FORM</h2>
              <p>
                Complete the following form to let us know how you wish to
                support GOD’S FAMILY MINISTRY.
              </p>
            </div>
            <DonationFormFields />
          </section>
        </section>

        <div className="df-container df-page-content">
          <DonationInformation />
        </div>
      </main>
    </>
  );
}

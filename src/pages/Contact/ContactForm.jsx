import { useState } from "react";
import { AlertCircle, CheckCircle2, HeartHandshake, Send } from "lucide-react";

import "./ContactForm.css";
import SEO from "../../components/common/SEO";

const initialForm = {
  fullName: "",
  fatherName: "",
  spouseName: "",
  age: "",
  occupation: "",
  stateCountry: "",
  address: "",
  mobile: "",
  email: "",
  prayerRequest: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setErrorMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must contain at least 2 characters.";
    }

    if (!formData.fatherName.trim()) {
      newErrors.fatherName = "Please enter your father's name.";
    } else if (formData.fatherName.trim().length < 2) {
      newErrors.fatherName = "Please enter a valid father's name.";
    }

    if (formData.spouseName.trim() && formData.spouseName.trim().length < 2) {
      newErrors.spouseName = "Please enter a valid spouse name.";
    }

    if (!formData.age) {
      newErrors.age = "Please enter your age.";
    } else if (
      !Number.isInteger(Number(formData.age)) ||
      Number(formData.age) < 1 ||
      Number(formData.age) > 120
    ) {
      newErrors.age = "Enter a valid age between 1 and 120.";
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation = "Please enter your occupation.";
    }

    if (!formData.stateCountry.trim()) {
      newErrors.stateCountry = "Please enter your state and country.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Please enter your permanent address.";
    } else if (formData.address.trim().length < 5) {
      newErrors.address = "Please enter a complete address.";
    }

    const mobileDigits = formData.mobile.replace(/\D/g, "");

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Please enter your mobile number.";
    } else if (mobileDigits.length < 7 || mobileDigits.length > 15) {
      newErrors.mobile = "Enter a valid mobile number (7–15 digits).";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.prayerRequest.trim()) {
      newErrors.prayerRequest = "Please enter your prayer request.";
    } else if (formData.prayerRequest.trim().length < 5) {
      newErrors.prayerRequest =
        "Prayer request must contain at least 5 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "prayer",
          ...formData,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your form. Please try again.",
        );
      }

      setSubmitted(true);
      setFormData(initialForm);
      setErrors({});
    } catch (error) {
      console.error("Contact form submission error:", error);

      setErrorMessage(
        error.message || "Something went wrong. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderError = (field) => {
    if (!errors[field]) return null;

    return (
      <span className="ipl-form-error">
        <AlertCircle size={13} />
        {errors[field]}
      </span>
    );
  };

  return (
    <>
      <SEO
        title="International Prayer Tower"
        description="Connect with International Prayer Line – God's Family through our International Prayer Tower. Share your prayer requests and join us in prayer for healing, peace, protection, family blessings and God's guidance."
        path="/prayer-tower/online-prayer-tower"
      />
      <section className="ipl-form-card">
        <div className="ipl-form-header">
          <div className="ipl-form-icon">
            <HeartHandshake size={28} />
          </div>

          <span className="ipl-form-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h2>We Would Love to Hear From You</h2>

          <p>
            Share your details and prayer request with us. Our ministry team
            will be glad to connect with you.
          </p>
        </div>

        <div className="ipl-form-divider" />

        {submitted ? (
          <div className="ipl-form-success" role="status">
            <div className="ipl-form-success-icon">
              <CheckCircle2 size={43} />
            </div>

            <span className="ipl-form-eyebrow">FORM SUBMITTED</span>
            <h3>Thank You for Contacting Us!</h3>

            <p>
              Thank you very much for contacting GOD’S FAMILY MINISTRY. May
              Almighty GOD be with you always and bless you more. Amen. We will
              contact you shortly.
            </p>

            <button
              type="button"
              className="ipl-form-another-button"
              onClick={() => {
                setSubmitted(false);
                setErrorMessage("");
              }}
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form className="ipl-form" onSubmit={handleSubmit} noValidate>
            <div className="ipl-form-section-heading">
              <span>01</span>
              <div>
                <h3>Personal Information</h3>
                <p>Please provide your basic details below.</p>
              </div>
            </div>

            <div className="ipl-form-grid">
              <div className="ipl-form-field">
                <label htmlFor="ipl-fullName">
                  Full Name <span>*</span>
                </label>
                <input
                  id="ipl-fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className={errors.fullName ? "ipl-has-error" : ""}
                />
                {renderError("fullName")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-fatherName">
                  Father Name <span>*</span>
                </label>
                <input
                  id="ipl-fatherName"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  placeholder="Enter your father's name"
                  className={errors.fatherName ? "ipl-has-error" : ""}
                />
                {renderError("fatherName")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-spouseName">Spouse Name</label>
                <input
                  id="ipl-spouseName"
                  name="spouseName"
                  value={formData.spouseName}
                  onChange={handleChange}
                  placeholder="Enter spouse name (if applicable)"
                  className={errors.spouseName ? "ipl-has-error" : ""}
                />
                {renderError("spouseName")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-age">
                  Age <span>*</span>
                </label>
                <input
                  id="ipl-age"
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                  min="1"
                  max="120"
                  className={errors.age ? "ipl-has-error" : ""}
                />
                {renderError("age")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-occupation">
                  Occupation <span>*</span>
                </label>
                <input
                  id="ipl-occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="Enter your occupation"
                  className={errors.occupation ? "ipl-has-error" : ""}
                />
                {renderError("occupation")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-stateCountry">
                  State & Country Name <span>*</span>
                </label>
                <input
                  id="ipl-stateCountry"
                  name="stateCountry"
                  value={formData.stateCountry}
                  onChange={handleChange}
                  placeholder="Enter your state and country"
                  className={errors.stateCountry ? "ipl-has-error" : ""}
                />
                {renderError("stateCountry")}
              </div>

              <div className="ipl-form-field ipl-form-field-full">
                <label htmlFor="ipl-address">
                  Permanent Address <span>*</span>
                </label>
                <textarea
                  id="ipl-address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete permanent address"
                  rows={3}
                  className={errors.address ? "ipl-has-error" : ""}
                />
                {renderError("address")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-mobile">
                  Mobile Number <span>*</span>
                </label>
                <input
                  id="ipl-mobile"
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter your mobile number"
                  autoComplete="tel"
                  className={errors.mobile ? "ipl-has-error" : ""}
                />
                {renderError("mobile")}
              </div>

              <div className="ipl-form-field">
                <label htmlFor="ipl-email">Email ID</label>
                <input
                  id="ipl-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  className={errors.email ? "ipl-has-error" : ""}
                />
                {renderError("email")}
              </div>
            </div>

            <div className="ipl-form-section-heading ipl-form-prayer-heading">
              <span>02</span>
              <div>
                <h3>Your Prayer Request</h3>
                <p>Let us know how we can stand with you in prayer.</p>
              </div>
            </div>

            <div className="ipl-form-field">
              <label htmlFor="ipl-prayerRequest">
                Prayer Request <span>*</span>
              </label>
              <textarea
                id="ipl-prayerRequest"
                name="prayerRequest"
                value={formData.prayerRequest}
                onChange={handleChange}
                placeholder="Write your prayer request here..."
                rows={5}
                className={errors.prayerRequest ? "ipl-has-error" : ""}
              />
              {renderError("prayerRequest")}
            </div>

            {errorMessage && (
              <div className="ipl-form-submit-error" role="alert">
                <AlertCircle size={18} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="ipl-form-footer">
              <p>
                <span>*</span> Required fields
              </p>

              <button
                className="ipl-form-submit-button"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    Submit Contact Form
                    <Send size={17} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </section>
    </>
  );
}

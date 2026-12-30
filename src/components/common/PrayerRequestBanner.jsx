
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  MessageCircleHeart,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import "../../styles/components/PrayerRequestBanner.css";

export default function PrayerRequestBanner() {
  return (
    <section className="prayer-request-banner">
      <div className="prayer-request-banner-container">
        <div className="prayer-request-banner-icon">
          <HeartHandshake size={30} />
        </div>

        <div className="prayer-request-banner-content">
          <span className="prayer-request-banner-eyebrow">
            <Sparkles size={14} />
            WE ARE HERE TO PRAY WITH YOU
          </span>

          <h2>
            Is There Something You Would Like Us to Pray For?
          </h2>

          <p>
            Whatever you or your family may be going through, share your
            prayer request with us. Let us stand together in faith,
            seeking God's peace, strength, comfort and guidance.
          </p>
        </div>

        <div className="prayer-request-banner-action">
          <Link to="/prayer-request" className="prayer-request-banner-button">
            <MessageCircleHeart size={18} />
            Submit Prayer Request
            <ArrowRight size={17} />
          </Link>

          <span>Your prayer request is precious to us.</span>
        </div>
      </div>
    </section>
  );
}

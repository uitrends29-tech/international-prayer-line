
import { HeartHandshake, Sparkles } from "lucide-react";
import pastorImage from "../../assets/images/founder/pastor-pr-pani.png";
import "../../styles/components/FinalInvitationSection.css";

export default function FinalInvitationSection() {
  return (
    <section className="final-invitation-section">
      <div className="final-invitation-container">
        <div className="final-invitation-heading">
          <span>
            <Sparkles size={15} />
            OUR FINAL MESSAGE TO YOU
          </span>
          <h2>DEAR FRIEND, NEVER LOSE HOPE!</h2>
        </div>

        <div className="final-invitation-layout">
          {/* PASTOR PROFILE */}
          <aside className="final-pastor-profile">
            <div className="final-pastor-image">
              <img
                src={pastorImage}
                alt="Pastor P. R. Pani"
                loading="lazy"
              />
            </div>

            <div className="final-pastor-details">
              <span className="pastor-profile-label">WITH LOVE AND PRAYERS</span>
              <h3>Pastor P. R. Pani</h3>
              <p>Founder and President</p>
              <strong>
                INTERNATIONAL PRAYER LINE – GOD'S FAMILY
              </strong>
            </div>
          </aside>

          {/* FINAL MESSAGE */}
          <div className="final-invitation-content">
            <p>
              Life may sometimes bring unexpected difficulties. There may be
              days when you do not understand what is happening around you.
              There may be moments when your prayers seem unanswered, your
              strength becomes weak and your heart becomes heavy.
            </p>

            <h3>But remember:</h3>

            <div className="final-invitation-reminders">
              <p>God has not stopped loving you.</p>
              <p>
                Jesus Christ is the same yesterday, today and forever.
              </p>
              <p>The promises of God remain true.</p>
            </div>

            <p>
              Continue to pray. Continue to believe. Continue to trust in the
              Lord. Continue to walk in righteousness and never give up your
              faith.
            </p>

            <p>
              Do not allow temporary difficulties to take away your eternal
              hope in Jesus Christ.
            </p>

            <p>
              Our earnest prayer is that you and your family may grow in
              God's grace, walk in His truth, experience His peace and remain
              faithful to Him throughout your lives.
            </p>
          </div>
        </div>

        {/* FINAL BLESSING */}
        <div className="final-invitation-blessing">
          <HeartHandshake size={26} />
          <h3>
            MAY THE LOVE OF GOD SURROUND YOU, THE GRACE OF OUR LORD JESUS
            CHRIST STRENGTHEN YOU, AND THE FELLOWSHIP OF THE HOLY SPIRIT
            BE WITH YOU ALWAYS!
          </h3>
        </div>
      </div>
    </section>
  );
}

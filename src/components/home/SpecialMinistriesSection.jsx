
import { HeartHandshake } from "lucide-react";
import { ministryData } from "../../data/home/ministryData";
import "../../styles/components/SpecialMinistriesSection.css";

export default function SpecialMinistriesSection() {
  return (
    <section className="special-ministries-section">
      <div className="special-ministries-container">

        <div className="special-ministries-heading">
          <span className="special-ministries-eyebrow">
            <HeartHandshake size={17} />
            OUR MINISTRY AND PRAYER SERVICES
          </span>

          <h2>OUR SPECIAL PRAYER MINISTRIES</h2>

          <p>
            Through INTERNATIONAL PRAYER LINE – GOD’S FAMILY, we desire
            to provide spiritual encouragement and prayer support in the
            following important areas.
          </p>

          <div className="ministries-heading-decoration">
            <span />
            <HeartHandshake size={19} />
            <span />
          </div>
        </div>

        <div className="special-ministries-list">
          {ministryData.map((ministry, index) => {
            const Icon = ministry.icon;
            const reverse = index % 2 !== 0;

            return (
              <article
                className={`ministry-row ${reverse ? "reverse" : ""}`}
                key={ministry.id}
              >
                {/* DECORATIVE MINISTRY PANEL */}
                <div className="ministry-info-panel">
                  <div className="ministry-info-icon">
                    <Icon size={34} strokeWidth={1.6} />
                  </div>

                  <span className="ministry-info-letter">
                    {ministry.letter}
                  </span>

                  <h3>{ministry.title}</h3>

                  <span className="ministry-info-divider" />

                  <p>{ministry.subtitle}</p>

                  <span className="ministry-info-number">
                    {String(index + 1).padStart(2, "0")} / 08
                  </span>
                </div>

                {/* ORIGINAL MINISTRY CONTENT */}
                <div className="ministry-text-panel">
                  <div className="ministry-paragraphs">
                    {ministry.paragraphs.map((paragraph, paragraphIndex) => (
                      <p
                        key={`${ministry.id}-${paragraphIndex}`}
                        className={
                          paragraphIndex === 0
                            ? "ministry-intro-paragraph"
                            : ""
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {ministry.closingStatement && (
                    <div className="ministry-final-statement">
                      <HeartHandshake size={21} />
                      <p>{ministry.closingStatement}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

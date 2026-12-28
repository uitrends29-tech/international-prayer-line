
import { useState } from "react";
import {
  BookOpen,
  Bookmark,
  Cross,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { biblePromises } from "../../data/home/biblePromises";
import "../../styles/components/BiblePromisesSection.css";

export default function BiblePromisesSection() {
  const [activeTestament, setActiveTestament] = useState("oldTestament");

  const promises = biblePromises[activeTestament];

  return (
    <section className="bible-promises-section">
      <div className="bible-promises-container">

        <div className="bible-promises-heading">
          <span className="bible-promises-eyebrow">
            <BookOpen size={16} />
            OUR BIBLICAL FOUNDATION
          </span>

          <h2>
            Twenty Important
            <span> Holy Bible Promises</span>
          </h2>

          <p className="bible-promises-motto">
            GOD'S WORD IS OUR FOUNDATION; PRAYER IS OUR PRIVILEGE
            AND JESUS CHRIST IS OUR HOPE!
          </p>

          <p className="bible-promises-intro">
            The Holy Bible is the foundation of our faith and
            ministry. These scriptures remind us of God's love,
            faithfulness, strength, protection and everlasting promises.
          </p>
        </div>

        <div className="bible-testament-tabs">
          <button
            type="button"
            className={
              activeTestament === "oldTestament" ? "active" : ""
            }
            onClick={() => setActiveTestament("oldTestament")}
          >
            <BookOpen size={17} />
            Old Testament
            <span>10</span>
          </button>

          <button
            type="button"
            className={
              activeTestament === "newTestament" ? "active" : ""
            }
            onClick={() => setActiveTestament("newTestament")}
          >
            <Cross size={17} />
            New Testament
            <span>10</span>
          </button>
        </div>

        <div className="bible-testament-heading">
          <div className="bible-testament-heading-icon">
            {activeTestament === "oldTestament" ? (
              <BookOpen size={22} />
            ) : (
              <Cross size={22} />
            )}
          </div>

          <div>
            <span>HOLY SCRIPTURES</span>
            <h3>
              {activeTestament === "oldTestament"
                ? "Ten Important Scriptures from the Old Testament"
                : "Ten Important Scriptures from the New Testament"}
            </h3>
          </div>
        </div>

        <div className="bible-promises-grid">
          {promises.map((promise) => (
            <article
              className="bible-promise-card"
              key={promise.number}
            >
              <div className="bible-promise-card-top">
                <span className="bible-promise-number">
                  {promise.number}
                </span>

                <Bookmark size={18} />
              </div>

              <span className="bible-promise-reference">
                {promise.reference}
              </span>

              <h4>{promise.title}</h4>

              <div className="bible-promise-divider" />

              <p className="bible-promise-verse">
                "{promise.verse}"
              </p>
            </article>
          ))}
        </div>

        <div className="bible-promises-bottom">
          <div className="bible-promises-bottom-icon">
            <Sparkles size={24} />
          </div>

          <div>
            <h3>Let God's Word Strengthen Your Faith</h3>
            <p>
              Read, meditate upon and follow the teachings of
              Almighty God. May His Word guide your life and family.
            </p>
          </div>

          <a
            href="https://www.bible.com/"
            target="_blank"
            rel="noreferrer"
            className="bible-promises-read-link"
          >
            Read the Bible
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

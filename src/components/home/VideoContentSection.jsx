import {
  HeartHandshake,
  BookOpen,
  Globe2,
  Video,
  Play,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { homeVideos } from "../../data/home/homeVideos";

import "../../styles/components/VideoContentSection.css";

export default function VideoContentSection() {
  return (
    <section className="video-feature-section">
      <div className="container">
        <div className="video-feature-container">
          {/* LEFT: ORIGINAL VIDEO GALLERY PANEL */}
          <div className="video-gallery-panel">
            <div className="video-gallery-header">
              <div>
                <span className="video-gallery-eyebrow">
                  WATCH AND BE INSPIRED
                </span>

                <h2>Our Ministry in Action</h2>
              </div>

              <div className="video-gallery-header-icon">
                <Video size={22} />
              </div>
            </div>

            <div className="home-video-grid">
              {homeVideos.slice(0, 4).map((video, index) => (
                <article
                  className="home-video-card"
                  key={video.id || video.videoId || index}
                >
                  <div className="home-video-frame">
                    {video.videoId ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                        title={video.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    ) : (
                      <div className="video-placeholder">
                        <Play size={30} fill="currentColor" />
                      </div>
                    )}
                  </div>

                  <div className="home-video-caption">
                    <span className="video-caption-play">
                      <Play size={12} fill="currentColor" />
                    </span>

                    <h3>{video.title}</h3>
                  </div>
                </article>
              ))}
            </div>

            <div className="video-gallery-footer">
              <span>Faith • Hope • Love</span>
              <span>Sharing God's Message</span>
            </div>
          </div>

          {/* RIGHT: ABOUT INTERNATIONAL PRAYER LINE */}
          <div className="video-about-side">
            <div className="video-about-heading">
              <span className="video-about-eyebrow">
                ABOUT INTERNATIONAL PRAYER LINE – GOD’S FAMILY
              </span>

              <h2>
                A Universal Family
                <br />
                United Through
                <br />
                <span>Prayer, Faith and</span>
                <br />
                <span>Divine Love</span>
              </h2>
            </div>

            {/* ORIGINAL INTRODUCTORY CONTENT */}
            <div className="video-about-intro">
              <p className="video-about-lead">
                INTERNATIONAL PRAYER LINE – GOD’S FAMILY is a Christian
                spiritual ministry founded upon the eternal Word of Almighty God
                and the teachings of our Lord Jesus Christ.
              </p>

              <p>
                Our ministry has a special burden for individuals and families
                who are going through difficult situations physically, mentally,
                emotionally, financially, socially and spiritually.
              </p>
            </div>

            {/* DECORATIVE HIGHLIGHT BOXES */}
            <div className="video-about-highlights">
              <div className="video-about-highlight">
                <div className="video-about-highlight-icon">
                  <HeartHandshake size={22} />
                </div>
                <div>
                  <h3>Love and Compassion</h3>
                  <p>Standing with people through prayer and care.</p>
                </div>
              </div>

              <div className="video-about-highlight">
                <div className="video-about-highlight-icon">
                  <BookOpen size={22} />
                </div>
                <div>
                  <h3>Faith in God's Word</h3>
                  <p>Encouraging a life rooted in biblical teachings.</p>
                </div>
              </div>

              <div className="video-about-highlight">
                <div className="video-about-highlight-icon">
                  <Globe2 size={22} />
                </div>
                <div>
                  <h3>Prayer for the World</h3>
                  <p>
                    Praying for individuals and families throughout the nations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* FULL-WIDTH ORIGINAL ABOUT CONTENT */}
        <div className="video-about-full-content">
          <p>
            We understand that behind every smiling face there may be an untold
            story of suffering. Some people silently carry physical pain, some
            shed tears because of family problems, some struggle with financial
            difficulties, and others desperately seek peace, healing,
            deliverance and spiritual freedom.
          </p>

          <p>
            There are people who have been praying for years for the blessing of
            a child. There are parents who are worried about the future of their
            children. There are husbands and wives longing for restoration in
            their marriages. There are sick people searching for comfort and
            healing, and there are broken-hearted individuals who feel lonely
            and forgotten.
          </p>

          <div className="video-about-message">
            <span>
              Dear Friend, we want to remind you of one precious truth:
            </span>

            <h3>
              YOU ARE NOT FORGOTTEN BY GOD. YOUR TEARS ARE NOT HIDDEN FROM HIM.
              YOUR LIFE IS PRECIOUS IN HIS SIGHT.
            </h3>
          </div>

          <p>
            Our ministry desires to bring these individuals and families before
            the throne of God's grace through sincere prayer and intercession.
          </p>

          <p>
            We believe that prayer should be accompanied by love, compassion,
            faith, forgiveness, holiness and obedience to God's Word.
          </p>

          <p>
            Our ultimate desire is not merely to conduct prayer programmes, but
            to encourage people to establish a personal relationship with Jesus
            Christ, grow in spiritual wisdom and understanding, live a holy life
            and receive the everlasting salvation offered through Him.
          </p>

          <Link to="/about" className="video-about-button">
            Know More About Our Ministry
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

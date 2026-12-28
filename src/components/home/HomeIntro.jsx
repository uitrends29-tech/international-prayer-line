import { HeartHandshake, Cross, Globe2, Heart, Sparkles } from "lucide-react";
import "../../styles/components/HomeIntro.css";

// Add the introduction image when ready.
import introImage from "../../assets/images/home/intro-prayer.png";

export default function HomeIntro() {
  return (
    <section className="home-intro-section">
      <div className="home-intro-container">
        {/* LEFT SIDE - IMAGE */}
        {/* LEFT SIDE - IMAGE */}
        <div className="home-intro-image-wrap">
          <img
            src={introImage}
            alt="International Prayer Line – God's Family"
            className="home-intro-image"
          />

          {/* <div className="home-intro-image-label">
            <span>GOD'S FAMILY</span>
            <small>A Family United in Prayer</small>
          </div> */}
        </div>

        {/* RIGHT SIDE - INTRODUCTION */}
        <div className="home-intro-content">
          <span className="home-intro-eyebrow">
            INTERNATIONAL PRAYER LINE – GOD’S FAMILY
          </span>

          <h2>
            A Worldwide Christian Prayer, Healing, Deliverance, Anointing and
            Salvation Ministry
          </h2>

          <div className="home-intro-statement">
            <div className="home-intro-statement-icon">
              <Heart size={21} />
            </div>
            <div>
              <h3>OUR MOTTO</h3>
              <p>
                WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE PEOPLE AND
                FAMILIES OF THE WORLD.
              </p>
            </div>
          </div>

          <div className="home-intro-statement">
            <div className="home-intro-statement-icon">
              <Cross size={21} />
            </div>
            <div>
              <h3>OUR DIVINE CALLING</h3>
              <p>
                Sharing God's Love, Truth, Care, Compassion, Healing,
                Deliverance, Spiritual Blessings and Salvation with Every
                Individual and Family Throughout the World.
              </p>
            </div>
          </div>
        </div>

        {/* FULL WELCOME CONTENT */}
        <div className="home-intro-welcome">
          <div className="home-intro-welcome-heading">
            <span>A HEARTFELT WELCOME</span>
            <h2>
              A HEARTFELT WELCOME TO INTERNATIONAL PRAYER LINE – GOD’S FAMILY
            </h2>
          </div>

          <div className="home-intro-welcome-text">
            <p className="home-intro-greeting">
              Respected and Beloved Brothers and Sisters in Christ,
            </p>

            <p>
              Warm Christian Greetings in the Precious and Mighty Name of our
              Lord and Saviour Jesus Christ!
            </p>

            <p>
              With hearts filled with divine love, faith, humility and
              compassion, we warmly welcome you to INTERNATIONAL PRAYER LINE –
              GOD’S FAMILY, a worldwide Christian prayer ministry established
              with a sincere desire to pray for, encourage, spiritually
              strengthen and lead people and families throughout the world
              towards Almighty God.
            </p>

            <p>
              We consider it a great privilege to welcome you to this spiritual
              family of prayer, faith, love and fellowship.
            </p>

            <p>
              Dear Beloved Friend, wherever you may be living, whatever language
              you may speak, and whatever circumstances you may be experiencing,
              you are precious in the sight of Almighty God.
            </p>

            <p className="home-intro-you-are-welcome">You are welcome here!</p>

            <p>
              Whether you are experiencing happiness or sorrow, health or
              sickness, prosperity or financial difficulties, peace or family
              struggles, please remember that God's love is available to you in
              every season of life.
            </p>

            <p>
              The Holy Bible reminds us that God is near to those who are
              broken-hearted, strengthens those who are weak, comforts those who
              mourn and gives hope to those who are discouraged.
            </p>

            <p>
              Our heartfelt desire is to become instruments of God's love and
              compassion by standing with people through prayer, biblical
              encouragement, spiritual counselling and the proclamation of the
              Gospel of Jesus Christ.
            </p>

            <p>
              We warmly welcome individuals and families from every nation,
              community, language and social background, without discrimination
              based on caste, creed, colour, nationality or religion.
            </p>
          </div>

          {/* MESSAGE TO THE WORLD */}
          <div className="home-intro-world-message">
            <div className="home-intro-world-icon">
              <Globe2 size={25} />
            </div>

            <div>
              <h3>OUR MESSAGE TO THE WORLD:</h3>
              <p>
                LOVE ONE ANOTHER. PRAY FOR ONE ANOTHER. CARE FOR ONE ANOTHER.
                FORGIVE ONE ANOTHER. HELP ONE ANOTHER. AND WALK TOGETHER IN THE
                LOVE OF JESUS CHRIST.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Phone, MessageCircle, BookOpen, PlayCircle } from "lucide-react";
import "../../styles/pages/prayer/PrayerContentPage.css";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function VideoGrid({ videos }) {
  return (
    <div className="prayer-video-grid">
      {videos.map((id) => (
        <a className="prayer-video" href={`https://youtu.be/${id}`} target="_blank" rel="noreferrer" key={id}>
          <div className="prayer-video-thumb">
            <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="Prayer ministry video" loading="lazy" />
            <PlayCircle size={38} />
          </div>
        </a>
      ))}
    </div>
  );
}

function ContactSection({ headings = [] }) {
  return (
    <section className="prayer-contact">
      <div className="prayer-section-heading"><span>PRAYER SUPPORT</span><h2>Contact Our Prayer Ministry</h2></div>
      <div className="prayer-contact-headings">
        {headings.map((heading) => <div className="prayer-contact-heading" key={heading}><h3>{heading}</h3><p>WhatsApp No.</p></div>)}
      </div>
      <div className="prayer-contact-list">
        {contacts.map((number) => (
          <div className="prayer-contact-item" key={number}>
            <strong><Phone size={16} /> {number}</strong>
            <div>
              <a href={`tel:${number}`}><Phone size={15} /> Call</a>
              <a href={`https://wa.me/${number.slice(1)}`} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BibleSection({ verses }) {
  const [tab, setTab] = useState("old");
  if (!verses) return null;
  const list = tab === "old" ? verses.old : verses.new;
  return (
    <section className="prayer-bible">
      <div className="prayer-section-heading"><span>HOLY BIBLE VERSES – KJV</span><h2>{verses.title || "Bible Verses"}</h2></div>
      <div className="prayer-tabs">
        <button className={tab === "old" ? "active" : ""} onClick={() => setTab("old")} type="button">Old Testament – 10 Verses</button>
        <button className={tab === "new" ? "active" : ""} onClick={() => setTab("new")} type="button">New Testament – 10 Verses</button>
      </div>
      <div className="prayer-verse-grid">
        {list.map((item, index) => (
          <article className="prayer-verse" key={item.ref}>
            <span>{(tab === "old" ? 1 : 11) + index}</span>
            <div><h3>{item.ref}</h3><p>“{item.text}”</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function PrayerContentPage({ title, subtitle, paragraphs = [], sections = [], videos = [], videoCopyFirst = [], videoCopySecond = [], contacts: contactHeadings = [], verses, prayer }) {
  return (
    <main className="prayer-content-page">
      <header className="prayer-page-hero">
        <span>INTERNATIONAL PRAYER LINE – GOD’S FAMILY</span>
        <h1>{title}</h1>
        {subtitle && <h2>{subtitle}</h2>}
      </header>
      <div className="prayer-page-container">
        {paragraphs.length > 0 && <section className="prayer-intro">{paragraphs.map((p, i) => <p key={i}>{p}</p>)}</section>}
        {sections.map((section, i) => (
          <section className="prayer-content-section" key={section.title || i}>
            {section.title && <h2>{section.title}</h2>}
            {section.paragraphs?.map((p, j) => <p key={j}>{p}</p>)}
            {section.items && <ol>{section.items.map((item, j) => <li key={j}>{item}</li>)}</ol>}
            {section.bullets && <ul>{section.bullets.map((item, j) => <li key={j}>{item}</li>)}</ul>}
          </section>
        ))}
        {videos.length === 8 && (
          <section className="prayer-video-layout">
            <div className="prayer-video-row"><VideoGrid videos={videos.slice(0, 4)} /><div>{videoCopyFirst.map((p, i) => <p key={i}>{p}</p>)}</div></div>
            <div className="prayer-video-row reverse"><div>{videoCopySecond.map((p, i) => <p key={i}>{p}</p>)}</div><VideoGrid videos={videos.slice(4)} /></div>
          </section>
        )}
        {contactHeadings.length > 0 && <ContactSection headings={contactHeadings} />}
        {verses && <BibleSection verses={verses} />}
        {prayer && <section className="prayer-closing"><h2>{prayer.title}</h2><p>{prayer.text}</p></section>}
      </div>
    </main>
  );
}

import { useState, useEffect, useRef } from "react";
import "./App.css";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const FILMS = [
  {
    id: 1,
    title: "ASHES OF EMPIRE",
    year: "2023",
    genre: "Epic Drama",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80",
    summary: "A sweeping saga of power, betrayal, and redemption set against the fall of a dynasty. Shot across three continents, this film redefines epic storytelling.",
    cast: ["Arjun Mehta", "Sofia Reyes", "Daniel Osei", "Lin Bao"],
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    awards: "Best Cinematography — National Film Awards 2023",
  },
  {
    id: 2,
    title: "THE LAST MONSOON",
    year: "2022",
    genre: "Drama / Romance",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&q=80",
    summary: "Two strangers caught in the final monsoon season of a dying coastal village discover love and loss in equal measure. A poetic meditation on time and memory.",
    cast: ["Priya Nair", "Marcus Webb", "Aiko Tanaka"],
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    awards: "Audience Choice — Mumbai International Film Festival",
  },
  {
    id: 3,
    title: "IRON SILENCE",
    year: "2022",
    genre: "Thriller",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80",
    summary: "A former intelligence operative must confront ghosts from her past when a classified mission resurfaces. Tension-laden and visually immaculate.",
    cast: ["Vera Kozlov", "James Okafor", "Siddharth Rao"],
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    awards: "Best Director — Asia Pacific Screen Awards",
  },
  {
    id: 4,
    title: "DAUGHTERS OF DUST",
    year: "2021",
    genre: "Art House",
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80",
    summary: "Three generations of women reclaim their ancestral land through music, memory, and myth. A visually stunning debut that earned international acclaim.",
    cast: ["Amara Diallo", "Leila Hassan", "Nadia Osei"],
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    awards: "Grand Jury Prize — Sundance 2021",
  },
];

const COLLABORATORS = [
  { id: 1, name: "Viktor Strand", role: "Director of Photography", bio: "Award-winning cinematographer with 20+ years across feature films and commercials. Known for his signature low-light aesthetic.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { id: 2, name: "Amara Diallo", role: "Costume Designer", bio: "Trained at Central Saint Martins, Amara brings historical authenticity and contemporary flair to every frame.", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
  { id: 3, name: "Chen Wei", role: "Composer", bio: "BAFTA-nominated composer whose orchestral scores have defined the emotional landscapes of over 30 international films.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { id: 4, name: "Nalini Kapoor", role: "Production Designer", bio: "A master of immersive environments, Nalini's sets have been praised as characters in themselves.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { id: 5, name: "Darius Wolfe", role: "Stunt Coordinator", bio: "Former military specialist turned Hollywood stunt coordinator. Safety-first philosophy with cinematic results.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { id: 6, name: "Yuki Tanaka", role: "VFX Supervisor", bio: "Pioneer in real-time VFX pipeline, Yuki bridges on-set practical work with seamless digital integration.", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80" },
  { id: 7, name: "Marcus Webb", role: "Sound Designer", bio: "Winner of three international sound design awards. Every soundscape Marcus builds is a world unto itself.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
  { id: 8, name: "Priya Nair", role: "Casting Director", bio: "Priya's instinct for talent has launched dozens of careers. Her casting choices consistently elevate narratives.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
  { id: 9, name: "Leon Ferreira", role: "Editor", bio: "Rhythmic, precise, and deeply intuitive — Leon's editing style has been described as 'invisible and omnipresent'.", img: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80" },
  { id: 10, name: "Sasha Morel", role: "Colorist", bio: "Sasha's color grading has defined the visual identity of three Oscar-nominated films in the last five years.", img: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&q=80" },
];

const SERVICES = [
  { icon: "🎬", title: "Feature Film Production", desc: "End-to-end production management from development through post, with a proven track record of international releases." },
  { icon: "📺", title: "Television & OTT Series", desc: "Episodic content for streaming platforms. We manage writers' rooms, production pipelines, and delivery specs." },
  { icon: "📣", title: "Commercial & Brand Films", desc: "High-impact advertising films for global brands. Creative storytelling meets performance marketing." },
  { icon: "🎭", title: "Documentary Production", desc: "Investigative and artistic documentaries that have screened at Sundance, TIFF, and Hot Docs." },
  { icon: "✨", title: "Visual Effects", desc: "In-house VFX studio offering compositing, CGI environments, motion capture, and real-time Unreal Engine work." },
  { icon: "🎵", title: "Score & Sound Design", desc: "Original composition and spatial audio design for film, TV, and immersive media." },
  { icon: "🎞️", title: "Post-Production", desc: "Full post pipeline: editing, color grading, VFX, DCP mastering, and international deliverables." },
  { icon: "🤝", title: "Co-Production & Financing", desc: "Strategic co-production partnerships and content financing consultancy for independent filmmakers." },
];

const PARTNERS = [
  { name: "LUMIÈRE STUDIOS", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80" },
  { name: "APEX MEDIA", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80" },
  { name: "RED GATE FILMS", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80" },
  { name: "ORBIT PICTURES", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80" },
  { name: "NOVA BROADCAST", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80" },
  { name: "CINE GLOBAL", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80" },
];

const BTS_GALLERY = [
  "https://images.unsplash.com/photo-1598387993441-a364f854cffd?w=600&q=80",
  "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80",
  "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=600&q=80",
  "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=600&q=80",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80",
  "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80",
];

const NAV_LINKS = ["Home", "About", "Films", "Team", "VFX", "Services", "Contact"];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__logo">
          <span className="logo-main">CRIMSON</span>
          <span className="logo-sub">FRAME</span>
        </div>
        <nav className="navbar__links">
          {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
        </nav>
        <button className="navbar__cta desktop-only">GET IN TOUCH</button>
        <button className={`hamburger ${menuOpen ? "hamburger--open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className="bar" /><span className="bar" /><span className="bar" />
        </button>
      </header>

      {menuOpen && <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />}
      <div className={`mobile-drawer ${menuOpen ? "mobile-drawer--open" : ""}`}>
        <div className="drawer-logo"><span className="logo-main">CRIMSON</span><span className="logo-sub">FRAME</span></div>
        {NAV_LINKS.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} className="drawer-link" onClick={() => setMenuOpen(false)}>{l}</a>
        ))}
        <a href="#contact" className="drawer-cta" onClick={() => setMenuOpen(false)}>GET IN TOUCH</a>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__video-wrap">
        <video className="hero__video" autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1600&q=80">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="hero__overlay" />
        <div className="hero__grain" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="eyebrow-rule" />
          SINCE 2004 · AWARD-WINNING CINEMA
          <span className="eyebrow-rule" />
        </p>
        <div className="hero__logo-reveal">
          <h1 className="hero__title">
            <span className="hero__title-line line1">CRIMSON</span>
            <span className="hero__title-line line2">FRAME</span>
          </h1>
          <p className="hero__title-sub"></p>
        </div>
        <p className="hero__tagline">
          We craft stories that outlast empires.<br />
          Cinema. Television. Legacy.
        </p>
        <div className="hero__actions">
          <a href="#films" className="btn btn--primary">VIEW OUR FILMS</a>
          <a href="#about" className="btn btn--ghost">OUR STORY ↓</a>
        </div>
      </div>

      <div className="hero__scroll">
        <span className="scroll-line" />
        <span className="scroll-label"></span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about__founder">
        <div className="about__founder-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
            alt="Founder"
            className="about__founder-img"
          />
          <div className="about__founder-badge">FOUNDER & DIRECTOR</div>
        </div>
        <div className="about__founder-copy">
          <p className="section-eye">LEADERSHIP</p>
          <h2 className="section-title">RAJIV <em>KRISHNAMURTHY</em></h2>
          <div className="title-rule" />
          <p className="about__bio">
            A visionary filmmaker whose debut feature premiered at Cannes and went on to win eleven international awards,
            Rajiv Krishnamurthy founded Crimson Frame Productions with one conviction: cinema must feel like lived truth.
          </p>
          <p className="about__bio">
            Over two decades, he has built a studio that bridges art-house integrity with mainstream reach — producing films
            that have screened across 60 countries, earned critical acclaim, and touched millions of lives.
          </p>
          <div className="about__stats">
            {[["20+", "Years"], ["60+", "Countries"], ["40+", "Awards"], ["15", "Features"]].map(([v, l]) => (
              <div key={l} className="about__stat">
                <span className="about__stat-val">{v}</span>
                <span className="about__stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about__bts">
        <p className="section-eye" style={{ textAlign: "center" }}>BEHIND THE SCENES</p>
        <h2 className="section-title" style={{ textAlign: "center" }}>ON SET WITH <em>OUR CREW</em></h2>
        <div className="title-rule" style={{ margin: "0 auto 48px" }} />
        <div className="bts-grid">
          {BTS_GALLERY.map((src, i) => (
            <div key={i} className={`bts-item bts-item--${i}`}>
              <img src={src} alt={`BTS ${i + 1}`} />
              <div className="bts-item__overlay" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FilmModal({ film, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="film-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="film-modal__inner">
          <div className="film-modal__left">
            <img src={film.poster} alt={film.title} className="film-modal__poster" />
          </div>
          <div className="film-modal__right">
            <p className="modal-eye">{film.genre} · {film.year}</p>
            <h2 className="film-modal__title">{film.title}</h2>
            <div className="title-rule" />
            <p className="film-modal__summary">{film.summary}</p>
            <div className="film-modal__cast">
              <p className="cast-label">CAST</p>
              <p className="cast-names">{film.cast.join(" · ")}</p>
            </div>
            {film.awards && (
              <div className="film-modal__award">
                <span className="award-icon">🏆</span>
                <span>{film.awards}</span>
              </div>
            )}
            <div className="film-modal__trailer">
              <p className="cast-label" style={{ marginBottom: 12 }}>OFFICIAL TRAILER</p>
              <div className="trailer-wrap">
                <iframe
                  src={film.trailer}
                  title={`${film.title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Films() {
  const [active, setActive] = useState(null);
  return (
    <section className="films" id="films">
      <p className="section-eye" style={{ textAlign: "center" }}>PORTFOLIO</p>
      <h2 className="section-title" style={{ textAlign: "center" }}>OUR <em>FILMS</em></h2>
      <div className="title-rule" style={{ margin: "0 auto 56px" }} />
      <div className="films-grid">
        {FILMS.map(film => (
          <div key={film.id} className="film-card" onClick={() => setActive(film)}>
            <div className="film-card__img-wrap">
              <img src={film.poster} alt={film.title} className="film-card__img" />
              <div className="film-card__overlay">
                <span className="film-card__play">▶ VIEW DETAILS</span>
              </div>
            </div>
            <div className="film-card__info">
              <p className="film-card__genre">{film.genre} · {film.year}</p>
              <h3 className="film-card__title">{film.title}</h3>
            </div>
          </div>
        ))}
      </div>
      {active && <FilmModal film={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function CollaboratorModal({ person, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="collab-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <img src={person.img} alt={person.name} className="collab-modal__img" />
        <div className="collab-modal__info">
          <p className="modal-eye">{person.role}</p>
          <h3 className="collab-modal__name">{person.name}</h3>
          <div className="title-rule" />
          <p className="collab-modal__bio">{person.bio}</p>
        </div>
      </div>
    </div>
  );
}

function Collaborators() {
  const [active, setActive] = useState(null);
  return (
    <section className="collabs" id="team">
      <p className="section-eye" style={{ textAlign: "center" }}>THE TEAM</p>
      <h2 className="section-title" style={{ textAlign: "center" }}>OUR <em>COLLABORATORS</em></h2>
      <div className="title-rule" style={{ margin: "0 auto 56px" }} />
      <div className="collabs-grid">
        {COLLABORATORS.map(p => (
          <div key={p.id} className="collab-card" onClick={() => setActive(p)}>
            <div className="collab-card__img-wrap">
              <img src={p.img} alt={p.name} className="collab-card__img" />
              <div className="collab-card__overlay">
                <span className="collab-card__view">VIEW PROFILE</span>
              </div>
            </div>
            <h4 className="collab-card__name">{p.name}</h4>
            <p className="collab-card__role">{p.role}</p>
          </div>
        ))}
      </div>
      {active && <CollaboratorModal person={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function VFX() {
  return (
    <section className="vfx" id="vfx">
      <div className="vfx__inner">
        <div className="vfx__copy">
          <div className="vfx__logo-block">
            <span className="vfx__logo-text">CRIMSON<em>VFX</em></span>
            <span className="vfx__logo-badge">VISUAL EFFECTS STUDIO</span>
          </div>
          <p className="section-eye" style={{ marginTop: 36 }}>CAPABILITIES</p>
          <h2 className="section-title">WHERE REALITY <em>ENDS</em></h2>
          <div className="title-rule" />
          <p className="vfx__desc">
            CrimsonVFX is our in-house visual effects studio — a team of 40+ artists pushing
            the boundaries of digital cinema. From photoreal CGI environments to seamless
            compositing, we deliver work that audiences never see — but always feel.
          </p>
          <div className="vfx__caps">
            {["CGI & 3D Animation", "Compositing & Matte Painting", "Motion Capture", "Unreal Engine Real-Time VFX", "Particle & Fluid Simulation", "Color Science"].map(c => (
              <div key={c} className="vfx__cap">
                <span className="vfx__cap-dot" />
                {c}
              </div>
            ))}
          </div>
        </div>
        <div className="vfx__reel">
          <div className="vfx__reel-wrap">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1"
              title="VFX Showreel"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="vfx__reel-label">◼ SHOWREEL 2024</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="partners">
      <p className="section-eye" style={{ textAlign: "center" }}>TRUSTED BY</p>
      <h2 className="section-title" style={{ textAlign: "center" }}>OUR <em>PARTNERS</em></h2>
      <div className="title-rule" style={{ margin: "0 auto 48px" }} />
      <div className="partners__track-wrap">
        <div className="partners__track">
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <div key={i} className="partner-logo">
              <span className="partner-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="services">
      <p className="section-eye" style={{ textAlign: "center" }}>WHAT WE OFFER</p>
      <h2 className="section-title" style={{ textAlign: "center" }}>OUR <em>SERVICES</em></h2>
      <div className="title-rule" style={{ margin: "0 auto 56px" }} />
      <div className="services-grid">
        {SERVICES.map(s => (
          <div key={s.title} className="service-card">
            <span className="service-card__icon">{s.icon}</span>
            <h3 className="service-card__title">{s.title}</h3>
            <p className="service-card__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <div className="contact__info">
          <p className="section-eye">REACH US</p>
          <h2 className="section-title">LET'S <em>CREATE</em><br />TOGETHER</h2>
          <div className="title-rule" />
          <div className="contact__details">
            <div className="contact__item">
              <span className="contact__icon">📞</span>
              <div>
                <p className="contact__label">PHONE</p>
                <a href="tel:+911234567890" className="contact__val">+91 12345 67890</a>
              </div>
            </div>
            <div className="contact__item">
              <span className="contact__icon">✉️</span>
              <div>
                <p className="contact__label">EMAIL</p>
                <a href="mailto:hello@crimsonframe.com" className="contact__val">hello@crimsonframe.com</a>
              </div>
            </div>
            <div className="contact__item">
              <span className="contact__icon">📍</span>
              <div>
                <p className="contact__label">STUDIO</p>
                <p className="contact__val">42 Film Nagar, Jubilee Hills<br />Hyderabad, Telangana 500033</p>
              </div>
            </div>
          </div>
          <div className="contact__socials">
            {[
              { label: "Instagram", href: "#" },
              { label: "YouTube", href: "#" },
              { label: "Vimeo", href: "#" },
              { label: "LinkedIn", href: "#" },
              { label: "Twitter / X", href: "#" },
            ].map(s => (
              <a key={s.label} href={s.href} className="social-pill">{s.label}</a>
            ))}
          </div>
        </div>

        <div className="contact__map-wrap">
          {/* Google Maps embed — replace YOUR_API_KEY with real key */}
          <iframe
            title="Studio Location"
            className="contact__map"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2653957695577!2d78.39928!3d17.431578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb972792596681%3A0x4be3c8a47c3823e7!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          />
          <div className="contact__form">
            <h3 className="form-title">SEND A MESSAGE</h3>
            <div className="form-group">
              <input type="text" placeholder="Your Name" className="form-input" />
              <input type="email" placeholder="Email Address" className="form-input" />
            </div>
            <input type="text" placeholder="Subject" className="form-input form-input--full" />
            <textarea placeholder="Your message..." className="form-textarea" rows={4} />
            <button className="btn btn--primary btn--full">SEND MESSAGE</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="logo-main">CRIMSON</span>
            <span className="logo-sub">FRAME</span>
          </div>
          <p className="footer__tagline">Cinema. Television. Legacy.</p>
        </div>
        <div className="footer__links-cols">
          <div className="footer__col">
            <p className="footer__col-title">NAVIGATE</p>
            {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="footer__link">{l}</a>)}
          </div>
          <div className="footer__col">
            <p className="footer__col-title">CONNECT</p>
            {["Instagram", "YouTube", "Vimeo", "LinkedIn", "Twitter / X"].map(s => (
              <a key={s} href="#" className="footer__link">{s}</a>
            ))}
          </div>
          <div className="footer__col">
            <p className="footer__col-title">CONTACT</p>
            <p className="footer__link">hello@crimsonframe.com</p>
            <p className="footer__link">+91 12345 67890</p>
            <p className="footer__link" style={{ marginTop: 12 }}>42 Film Nagar, Jubilee Hills<br />Hyderabad, India</p>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <p className="footer__copy">© 2026 Crimson Frame Productions. All Rights Reserved.</p>
        <div className="footer__bottom-links">
          <a href="#" className="footer__link">Privacy Policy</a>
          <a href="#" className="footer__link">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Films />
      <Collaborators />
      <VFX />
      <Partners />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
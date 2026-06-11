const email = "sabasolutions4@gmail.com";

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M14 7l5 5-5 5" />
  </svg>
);

const projects = [
  {
    number: "01",
    category: "Beauty / UK Market",
    title: "Luma Skin",
    description:
      "A launch-ready Instagram concept for a modern skincare label, built around education, trust, and a calm visual identity.",
    tags: ["Content strategy", "Reels", "Copywriting"],
    metric: "30-day",
    metricLabel: "launch plan",
    color: "coral",
    monogram: "LS",
  },
  {
    number: "02",
    category: "Hospitality / UAE Market",
    title: "Noya Coffee",
    description:
      "A community-first content direction designed to turn everyday café moments into recognizable, shareable brand stories.",
    tags: ["Art direction", "Community", "Campaigns"],
    metric: "4×",
    metricLabel: "weekly content",
    color: "lime",
    monogram: "NC",
  },
  {
    number: "03",
    category: "Wellness / US Market",
    title: "Good Form",
    description:
      "A social content system for a wellness startup balancing founder-led storytelling, useful education, and product discovery.",
    tags: ["Brand voice", "TikTok", "Analytics"],
    metric: "3-pillar",
    metricLabel: "content system",
    color: "violet",
    monogram: "GF",
  },
];

const services = [
  {
    number: "01",
    title: "Social Strategy",
    text: "Platform direction, audience research, content pillars, and practical growth roadmaps.",
  },
  {
    number: "02",
    title: "Content Planning",
    text: "Monthly calendars, campaign concepts, captions, hooks, and short-form video briefs.",
  },
  {
    number: "03",
    title: "Community Care",
    text: "Thoughtful comment and inbox management that keeps your brand responsive and human.",
  },
  {
    number: "04",
    title: "Reporting",
    text: "Clear monthly insights, performance reviews, and next-step recommendations without the jargon.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Saba home">
            Saba<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </div>
          <a className="email-link" href={`mailto:${email}`}>
            {email}
            <ArrowUpRight />
          </a>
        </nav>
      </header>

      <section className="hero container" id="top">
        <div className="availability">
          <span />
          Available for international projects
        </div>
        <h1>
          Social media
          <br />
          with <em>purpose.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            I&apos;m <strong>Saba</strong>, a social media manager helping
            thoughtful brands turn ideas into content people want to follow.
          </p>
          <a className="round-link" href="#work" aria-label="View selected work">
            <ArrowRight />
          </a>
        </div>
        <div className="orbit orbit-one" aria-hidden="true">
          <span>plan</span>
        </div>
        <div className="orbit orbit-two" aria-hidden="true">
          <span>create</span>
        </div>
      </section>

      <section className="trust-bar" aria-label="Specialties">
        <div className="ticker">
          <span>Strategy</span><i>✦</i>
          <span>Content</span><i>✦</i>
          <span>Community</span><i>✦</i>
          <span>Growth</span><i>✦</i>
          <span>Strategy</span><i>✦</i>
          <span>Content</span><i>✦</i>
          <span>Community</span><i>✦</i>
          <span>Growth</span><i>✦</i>
        </div>
      </section>

      <section className="work-section container" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Campaign concepts</h2>
          </div>
          <p className="section-note">
            Strategic sample projects showing how I approach different brands,
            audiences, and international markets.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className={`project-visual ${project.color}`}>
                <span className="project-number">{project.number}</span>
                <div className="phone">
                  <div className="phone-top" />
                  <div className="social-card">
                    <div className="social-head">
                      <span className="avatar">{project.monogram[0]}</span>
                      <span>{project.title.toLowerCase().replace(" ", ".")}</span>
                    </div>
                    <div className="social-art">{project.monogram}</div>
                    <div className="social-lines"><span /><span /><span /></div>
                  </div>
                </div>
                <div className="metric-card">
                  <strong>{project.metric}</strong>
                  <span>{project.metricLabel}</span>
                </div>
              </div>
              <div className="project-copy">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading light">
            <div>
              <p className="eyebrow">What I do</p>
              <h2>How I can help</h2>
            </div>
            <p className="section-note">
              Flexible social media support for founders, small teams, and
              growing brands across time zones.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service" key={service.title}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section container" id="about">
        <div className="about-mark" aria-hidden="true">
          <span>S</span>
          <i />
        </div>
        <div className="about-copy">
          <p className="eyebrow">A little about me</p>
          <h2>Clear strategy. Good content. No guesswork.</h2>
          <p>
            I&apos;m Saba, a social media manager who brings structure and
            personality together. I help brands show up consistently with
            content that feels natural to them and useful to their audience.
          </p>
          <p>
            I work remotely and communicate clearly across time zones, with
            organized workflows that make collaboration simple.
          </p>
          <div className="about-details">
            <span><b>Based in</b> Pakistan</span>
            <span><b>Working with</b> Brands worldwide</span>
            <span><b>Email</b> <a href={`mailto:${email}`}>{email}</a></span>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-inner">
          <p className="eyebrow">Have a project in mind?</p>
          <h2>Let&apos;s make your brand<br />worth following.</h2>
          <a className="contact-email" href={`mailto:${email}`}>
            {email}
            <ArrowUpRight />
          </a>
          <p className="response-note">Open to remote and international collaborations</p>
        </div>
      </section>

      <footer className="footer container">
        <a className="brand" href="#top">Saba<span>.</span></a>
        <p>Social Media Manager · Available worldwide</p>
        <p>© {new Date().getFullYear()} Saba</p>
      </footer>
    </main>
  );
}

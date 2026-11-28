
import React from "react";
import { Link } from "react-router-dom";
import { BrandMark, Icon } from "../components/UI";

const connections = [
  {
    category: "Study Partner",
    icon: "book",
    title: "Study partners",
    text: "Same goals. A rhythm that clicks. Make those library hours count.",
    tone: "sage",
    note: "Learn better, together",
  },
  {
    category: "Project Teammate",
    icon: "code",
    title: "Project teammates",
    text: "Find the people who turn your next big idea into something real.",
    tone: "peach",
    note: "Make something great",
  },
  {
    category: "Roommate",
    icon: "home",
    title: "Roommates",
    text: "Early bird or night owl? Find someone who feels like home.",
    tone: "lavender",
    note: "Share a little space",
  },
  {
    category: "Mentor",
    icon: "compass",
    title: "Mentors",
    text: "A fresh perspective from someone who gets where you want to go.",
    tone: "sand",
    note: "Grow in good company",
  },
];

export default function Home({ user }) {
  const start = user ? "/questionnaire" : "/register";

  return (
    <div className="home-page">
      <section className="hero page">

        {/* HERO TEXT */}
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="tiny-spark">
              <Icon name="sparkles" size={20} />
            </span>
            A LITTLE COMMON GROUND GOES A LONG WAY
          </div>

          <h1>
            Your campus.
            <br />
            Your kind of
            <br />
            <em>people.</em>

            <svg
              className="title-spark"
              viewBox="0 0 70 70"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m35 3 4 23 20-13-13 21 22 3-22 5 13 19-21-12-4 20-4-21-20 12 13-20-21-4 23-4-14-20 21 13 3-22Z"
                fill="currentColor"
              />
            </svg>
          </h1>

          <p>
            College is better with people who get you.
            Find study partners, teammates, roommates,
            and mentors you actually click with.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to={start}>
              Find my people
              <Icon name="arrow-right" size={19} />
            </Link>

            <a className="hero-how" href="#how-it-works">
              See how it works
              <Icon name="arrow-down" size={17} />
            </a>
          </div>

          <div className="hero-campus">
            <span className="campus-icon">
              <Icon name="shield" size={18} />
            </span>

            <span>
              Your campus. Your community.
              <br />
              <strong>Exclusively for Thapar students.</strong>
            </span>
          </div>
        </div>

        {/* HERO ARTWORK */}
        <div className="hero-art" aria-hidden="true">

          <div className="art-blob" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />

          <span className="art-spark spark-one">
            <Icon name="sparkles" size={46} />
          </span>

          <span className="art-spark spark-two">
            ✧
          </span>

          {/* TOP FLOATING NOTE */}
          <div className="art-note note-top">
            <span className="note-icon">
              <Icon name="sparkles" size={18} />
            </span>
            A little more in common.
          </div>

          {/* SAGE GREEN CARD */}
          <div className="illustration-card person-aanya">

            <div
              className="portrait-frame"
              style={{
                background: "#dce5d4",
                aspectRatio: "1 / 1",
                width: "100%",
              }}
            >
              <span className="portrait-label">
                <Icon name="book" size={13} />
                Study partner
              </span>
            </div>

            <div className="person-card-info">
              <div>
                <h2>Aanya</h2>
                <p>Big ideas. Better company.</p>
              </div>

              <span className="person-wave">
                ✦
              </span>
            </div>

            <div className="sample-tags">
              <span>Quiet study</span>
              <span>Machine learning</span>
            </div>
          </div>

          {/* LAVENDER CARD */}
          <div className="illustration-card person-dev">

            <div
              className="portrait-frame"
              style={{
                background: "#dcd8ec",
                aspectRatio: "1 / 1",
                width: "100%",
              }}
            />

            <div className="person-card-info">
              <div>
                <h2>Dev</h2>
                <p>Always up for a new build.</p>
              </div>

              <span className="person-wave dev-wave">
                <Icon name="arrow-up-right" size={15} />
              </span>
            </div>

            <div className="sample-tags">
              <span>Hackathons</span>
              <span>Frontend</span>
            </div>
          </div>

          {/* BOTTOM FLOATING NOTE */}
          <div className="art-note note-bottom">
            <span className="overlap-mark">
              <i />
              <i />
            </span>

            <div>
              Different people.
              <br />
              <strong>Shared possibilities.</strong>
            </div>
          </div>

          <div className="art-caption">
            A glimpse of your circle · Illustrative profiles
          </div>
        </div>

      </section>

      {/* VALUES SECTION */}
      <div className="home-values page">
        <span>
          <Icon name="shield" size={19} />
          University email verification
        </span>

        <span>
          <Icon name="sparkles" size={19} />
          Connections based on your preferences
        </span>

        <span>
          <Icon name="message" size={19} />
          Less searching. More connecting.
        </span>
      </div>

      {/* CONNECTION TYPES */}
      <section id="connections" className="connections-section page">

        <header className="section-heading">
          <div>
            <span className="eyebrow">
              MANY WAYS TO CONNECT
            </span>

            <h2>
              Who are you
              <br />
              <em>looking for?</em>
            </h2>
          </div>

          <p>
            A study session. A shared space. Your next big idea.
            <br />
            Every good thing starts with the right people.
          </p>
        </header>

        <div className="connection-grid">
          {connections.map((item, index) => (
            <Link
              key={item.category}
              to={
                user
                  ? `/questionnaire?category=${encodeURIComponent(item.category)}`
                  : "/register"
              }
              className={`connection-card connection-${item.tone}`}
            >

              <div className="connection-card-top">
                <span className="connection-icon">
                  <Icon name={item.icon} size={29} />
                </span>

                <span className="connection-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <div className="connection-card-bottom">
                <span>{item.note}</span>

                <span className="connection-arrow">
                  <Icon name="arrow-up-right" size={18} />
                </span>
              </div>

            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="how-section page">

        <header className="section-heading">
          <div>
            <span className="eyebrow">
              A SMALL START. A REAL CONNECTION.
            </span>

            <h2>
              Meet your people.
              <br />
              <em>In three little steps.</em>
            </h2>
          </div>

          <p>
            No complicated introductions.
            <br />
            Just a little about you, and a place to begin.
          </p>
        </header>

        <div className="steps">
          <article>
            <span className="how-step-number">01</span>
            <h3>Bring your whole self.</h3>
            <p>
              Make a profile with your interests and personality.
              Let people see a little of your world.
            </p>
          </article>

          <article>
            <span className="how-step-number">02</span>
            <h3>Find your common ground.</h3>
            <p>
              Choose a connection type and the preferences
              that matter. We'll compare your answers.
            </p>
          </article>

          <article>
            <span className="how-step-number">03</span>
            <h3>Start with a hello.</h3>
            <p>
              Explore your matches and send a message.
              A good conversation can go a long way.
            </p>
          </article>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta page">

        <div className="cta-decoration" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>

        <div>
          <span className="eyebrow">
            THERE'S A PLACE FOR YOU HERE
          </span>

          <h2>
            Good company.
            <br />
            <em>Great possibilities.</em>
          </h2>

          <p>Your next chapter starts with a connection.</p>

          <Link className="btn btn-dark" to={start}>
            Let's find your people
            <Icon name="arrow-up-right" size={18} />
          </Link>
        </div>

        <span className="cta-handwritten" aria-hidden="true">
          a little more you,
          <br />
          a little more together.
        </span>
      </section>

      {/* FOOTER */}
      <footer className="site-footer page">

        <Link to="/" className="brand">
          <BrandMark />
          <span>
            persona
            <span className="brand-light">match</span>
            <span className="brand-period">.</span>
          </span>
        </Link>

        <p>Built for the people who make campus, campus.</p>

        <a href="#main-content" className="footer-top">
          Back to top
          <Icon name="arrow-up-right" size={16} />
        </a>

      </footer>
    </div>
  );
}

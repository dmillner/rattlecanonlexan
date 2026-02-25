export default function Home() {
  return (
    <>
      {/* Decorative splatters */}
      <div className="splatter splatter-1" />
      <div className="splatter splatter-2" />
      <div className="splatter splatter-3" />

      {/* Header */}
      <header>
        <a href="#" className="logo">
          <div className="logo-icon">🎨</div>
          RATTLE<span className="accent">CAN</span>
        </a>
        <nav>
          <a href="#segments">Segments</a>
          <a href="#host">Host</a>
          <a href="#format">Format</a>
          <a href="#subscribe">Subscribe</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🎙️ New Episodes Weekly</span>
          <h1>
            <span className="line-1">RATTLECAN</span>
            <span className="line-2">ON LEXAN</span>
          </h1>
          <p className="tagline">
            Review<span>.</span> Build<span>.</span> Paint<span>.</span> Race
            <span>.</span>
          </p>
          <p className="hero-description">
            The RC podcast that covers everything from unboxing to the finish
            line. 10 minutes of pure hobby fuel&mdash;built for creators,
            racers, and builders who live for the send.
          </p>
          <div className="cta-group">
            <a href="#subscribe" className="btn btn-primary">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Watch Now
            </a>
            <a href="#segments" className="btn btn-secondary">
              Explore Segments
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="value-prop">
        <div className="section-header">
          <p className="section-label">Why Tune In?</p>
          <h2 className="section-title">Your Pit Crew in Podcast Form</h2>
        </div>
        <div className="value-grid">
          <div className="value-card">
            <div className="value-icon">⏱️</div>
            <h3>10 Minutes. No Filler.</h3>
            <p>
              We respect your time. Every episode is packed with actionable
              content&mdash;no rambling, no fluff. Get your RC fix during a
              lunch break or between heats.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🎬</div>
            <h3>Clip-Ready Content</h3>
            <p>
              Every segment is designed for social sharing. Quick tips, hot
              takes, and paint tutorials that work as standalone TikToks and
              Reels.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🔧</div>
            <h3>Real Talk, Real Setups</h3>
            <p>
              No sponsored scripts. Honest reviews, practical tech tips, and
              painting techniques that actually work. From the bench to the
              track.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🏁</div>
            <h3>Community First</h3>
            <p>
              We celebrate local tracks, shout out crew builds, and keep the
              hobby alive. This isn&apos;t just content&mdash;it&apos;s a pit
              stop for the culture.
            </p>
          </div>
        </div>
      </section>

      {/* Segments Section */}
      <section className="segments" id="segments">
        <div className="section-header">
          <p className="section-label">The Format</p>
          <h2 className="section-title">Five Segments. One Mission.</h2>
        </div>
        <div className="segments-grid">
          <div className="segment-card">
            <div className="segment-number">01</div>
            <h3 className="segment-name">Quick Spray</h3>
            <p className="segment-time">~1:30</p>
            <p className="segment-desc">
              Industry news, product drops, and community shoutouts.
              What&apos;s poppin&apos; in the RC world this week.
            </p>
          </div>
          <div className="segment-card">
            <div className="segment-number">02</div>
            <h3 className="segment-name">60-Second Setup</h3>
            <p className="segment-time">~1:30</p>
            <p className="segment-desc">
              One tactical tip to make you faster. Shock oils, gear ratios,
              suspension tweaks&mdash;in 60 seconds flat.
            </p>
          </div>
          <div className="segment-card">
            <div className="segment-number">03</div>
            <h3 className="segment-name">Unbox &amp; Judge</h3>
            <p className="segment-time">~2:30</p>
            <p className="segment-desc">
              Honest product reviews with clear verdicts. What&apos;s fire.
              What&apos;s mid. The score you can trust.
            </p>
          </div>
          <div className="segment-card">
            <div className="segment-number">04</div>
            <h3 className="segment-name">Wet Paint</h3>
            <p className="segment-time">~2:00</p>
            <p className="segment-desc">
              Lexan painting tips, body prep, and showcase of insane community
              paint jobs. This is where art meets speed.
            </p>
          </div>
          <div className="segment-card">
            <div className="segment-number">05</div>
            <h3 className="segment-name">Full Send</h3>
            <p className="segment-time">~1:30</p>
            <p className="segment-desc">
              Racing culture, track stories, and your sign to stop thinking and
              start doing. The motivational closer.
            </p>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section className="host" id="host">
        <div className="host-container">
          <div className="host-image">
            <div className="host-image-frame">
              <div className="host-placeholder">
                <div className="host-placeholder-icon">🎤</div>
                <p>Host Photo</p>
              </div>
            </div>
          </div>
          <div className="host-content">
            <p className="section-label">Your Host</p>
            <h2>BADRU</h2>
            <p className="host-title">
              Builder &bull; Painter &bull; Racer &bull; Storyteller
            </p>
            <p className="host-bio">
              From bone-stock Slashes to podium finishes, Badru has lived every
              level of the RC journey. He brings authentic energy, practical
              knowledge, and an infectious love for the hobby to every episode.
              No gatekeeping&mdash;just good vibes and real talk from the
              workbench.
            </p>
            <blockquote className="host-quote">
              &ldquo;Keep shaking those cans and sending those full
              sends.&rdquo;
            </blockquote>
            <div className="host-socials">
              <a href="#" className="social-link" title="YouTube">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="#" className="social-link" title="Instagram">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="#" className="social-link" title="TikTok">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Format Section */}
      <section className="format" id="format">
        <div className="format-container">
          <div className="section-header">
            <p className="section-label">The Numbers</p>
            <h2 className="section-title">Built for How You Watch</h2>
          </div>
          <div className="format-highlights">
            <div className="format-item">
              <div className="format-number">10</div>
              <p className="format-label">Minutes Per Episode</p>
            </div>
            <div className="format-item">
              <div className="format-number">5</div>
              <p className="format-label">Ready-to-Clip Segments</p>
            </div>
            <div className="format-item">
              <div className="format-number">1</div>
              <p className="format-label">Weekly Drop</p>
            </div>
          </div>
          <p className="format-description">
            Every episode is engineered for the modern viewer. Watch the full
            show on YouTube, catch clips on TikTok and Instagram, or listen on
            the go. However you consume, we&apos;ve got you covered.
          </p>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="subscribe" id="subscribe">
        <div className="section-header">
          <h2 className="section-title">Never Miss a Send</h2>
          <p>Subscribe wherever you watch. New episodes drop weekly.</p>
        </div>
        <div className="platform-links">
          <a href="#" className="platform-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            YouTube
          </a>
          <a href="#" className="platform-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Instagram
          </a>
          <a href="#" className="platform-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
            TikTok
          </a>
          <a href="#" className="platform-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-logo">RATTLECAN ON LEXAN</div>
        <p className="footer-tagline">Review. Build. Paint. Race.</p>
        <p className="footer-copy">
          &copy; 2024 Rattlecan on Lexan. All rights reserved. | Hosted by
          Badru
        </p>
      </footer>
    </>
  );
}

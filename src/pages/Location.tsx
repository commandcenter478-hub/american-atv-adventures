import { Link } from "react-router-dom";
import { DocumentTitle, HoursList } from "../components/Blocks";
import { HeroBackdrop } from "../components/Layout";
import { MAPS_HREF, PHONE_DISPLAY, PHONE_HREF, mediaUrl, posterSrc, scenicViews, trailFeatures } from "../data";

export function Location() {
  return (
    <>
      <DocumentTitle title="Location" />
      <section className="page-hero">
        <HeroBackdrop src={mediaUrl("scenic-georgia-trail.jpg")} />
        <div className="container page-hero-copy">
          <p className="eyebrow light">Fairburn, Georgia</p>
          <h1>Location & trails</h1>
          <p className="lede">
            Woods and dirt just south of Atlanta. About 15 minutes from the city, with free parking and a
            short hop from the meet-up to the trails.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container find-grid">
          <div>
            <p className="eyebrow">Conveniently located</p>
            <h2>Fairburn, about 15 minutes south of Atlanta</h2>
            <p>
              Easy to reach from the metro, and close to the trails once you are here. The exact directions
              and where to park are on your booking confirmation — we don’t publish a trail pin for
              drop-ins.
            </p>
            <div className="icon-grid two">
              <article className="icon-card">
                <h3>Easy to find</h3>
                <p>Fairburn, GA. Clear directions go out when the shop confirms your ride.</p>
              </article>
              <article className="icon-card">
                <h3>Free parking</h3>
                <p>Parking is free for guests. Leave room for trailers if the group is large.</p>
              </article>
            </div>
            <div className="stat-band compact">
              <div>
                <strong>15 min</strong>
                <span>From Atlanta</span>
              </div>
              <div>
                <strong>5 min</strong>
                <span>To the trails</span>
              </div>
            </div>
            <div className="hero-actions">
              <a className="btn btn-navy" href={MAPS_HREF} target="_blank" rel="noopener noreferrer">
                Get Directions
              </a>
              <a className="btn btn-orange" href={PHONE_HREF}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <aside className="locale-card">
            <div className="locale-map" aria-hidden="true">
              <span className="pin pin-city">Atlanta</span>
              <span className="road" />
              <span className="pin pin-shop">Fairburn</span>
              <span className="drive-time">south of the city</span>
            </div>
            <h3>Hours</h3>
            <HoursList />
            <p className="hint">Reservations required. Wednesday is closed. Call to confirm a time.</p>
          </aside>
        </div>
      </section>

      <section className="section scenic-band">
        <div className="scenic-band-bg" aria-hidden="true">
          <img src={mediaUrl("scenic-georgia-trail.jpg")} alt="" />
        </div>
        <div className="container">
          <header className="section-heading is-light">
            <p className="eyebrow light">Georgia outdoors</p>
            <h2>Woods, Trails & Wildlife</h2>
            <p>Pine woods, red-clay trails, and the wildlife that lives along them just south of Atlanta.</p>
          </header>
          <div className="scenic-grid">
            {scenicViews.map((item, index) => (
              <article key={item.file} className={`scenic-card ${index === 0 ? "is-feature" : ""}`}>
                <img src={mediaUrl(item.file)} alt={item.alt} width={1280} height={720} />
                <div className="scenic-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">On the trail</p>
            <h2>What makes these trails worth the drive</h2>
          </header>
          <div className="feature-grid">
            {trailFeatures.map((item) => (
              <article key={item.title} className="reason-card">
                <div className="reason-media">
                  <img src={posterSrc(item.file)} alt={item.alt} width={720} height={1280} />
                </div>
                <div className="reason-body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to explore the trails?</h2>
            <p>Tell us the date and how many riders. We’ll confirm before you drive down.</p>
            <div className="hero-actions center">
              <Link className="btn btn-orange" to="/contact">
                Book Your Adventure
              </Link>
              <Link className="btn btn-outline" to="/faqs">
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

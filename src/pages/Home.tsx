import { Link } from "react-router-dom";
import { DocumentTitle, GroupCallout, PolicySection, SectionHeading } from "../components/Blocks";
import { HeroBackdrop } from "../components/Layout";
import { Carousel, VideoCard } from "../components/Media";
import { IconCheck } from "../components/Icons";
import {
  MAPS_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SOCIAL,
  clips,
  heroClip,
  hours,
  mediaUrl,
  packages,
  posterSrc,
  reasons,
  scenicViews,
} from "../data";

export function Home() {
  return (
    <>
      <DocumentTitle
        full
        title="American ATV Adventures — Guided Off-Road Experiences in Georgia"
      />
      <section className="home-hero">
        <HeroBackdrop file="01_muddy_trail_reply" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">
              <p>Guided ATV tours · Fairburn, Georgia</p>
            </div>
            <h1>
              Experience the Freedom of <span className="accent">Off-Road Adventure</span>
            </h1>
            <p className="lede">
              Discover Georgia’s most exciting ATV trails with expert guides, top-quality equipment, and
              unforgettable memories near Atlanta.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-orange" to="/contact">
                Book Your Adventure
              </Link>
              <Link className="btn btn-outline" to="/tours">
                View Tours
              </Link>
            </div>
            <ul className="trust-row">
              <li>
                <IconCheck /> Safety first
              </li>
              <li>
                <IconCheck /> Expert guides
              </li>
              <li>
                <IconCheck /> Beginner friendly
              </li>
              <li className="stat-pill">100+ riders</li>
            </ul>
          </div>
          <div className="hero-media">
            <VideoCard clip={heroClip} variant="hero" />
          </div>
        </div>
      </section>

      <PolicySection />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why ride with us"
            title="Why choose American ATV Adventures?"
            text="Georgia trail rides with a guide, real machines, and rules that keep the day fun."
          />
          <div className="reasons">
            {reasons.map((reason) => (
              <article key={reason.title} className="reason-card">
                <div className="reason-media">
                  <img src={posterSrc(reason.file)} alt={reason.alt} width={720} height={1280} />
                </div>
                <div className="reason-body">
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="center-actions">
            <Link className="btn btn-navy" to="/about">
              Learn More About Us
            </Link>
          </p>
        </div>
      </section>

      <section className="section scenic-band" id="woods">
        <div className="scenic-band-bg" aria-hidden="true">
          <img src={mediaUrl("scenic-georgia-trail.jpg")} alt="" />
        </div>
        <div className="container">
          <SectionHeading
            light
            eyebrow="Georgia outdoors"
            title="Woods, Trails & Wildlife"
            text="Pine woods, red-clay trails, and the wildlife that lives along them just south of Atlanta."
          />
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

      <section className="section band-white" id="tours">
        <div className="container">
          <SectionHeading
            eyebrow="Tours & packages"
            title="Popular four wheeler adventures"
            text="One ATV per person. About 45 minutes to an hour with a guide. Parties of 4 or more, call."
          />
          <div className="popular-grid">
            {packages.map((item) => (
              <article key={item.slug} className="popular-card">
                <div className="reason-media">
                  <img src={posterSrc(item.file)} alt={item.alt} width={720} height={1280} />
                  <span className={`badge badge-${item.tone}`}>{item.badge}</span>
                </div>
                <div className="popular-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <p className="meta-line">{item.people} · {item.duration}</p>
                  <div className="price-row">
                    <p className="price">
                      ${item.price}
                      <small>$250 refundable deposit</small>
                    </p>
                    <Link className="btn btn-navy" to={`/contact?tour=${item.slug}`}>
                      {item.slug === "one" ? "Book Private Tour" : "Book Now"}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <GroupCallout />
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cta-band">
            <h2>Ready for your adventure?</h2>
            <p>Book now and get ready to ride Georgia trails just south of Atlanta.</p>
            <div className="hero-actions center">
              <Link className="btn btn-orange" to="/contact">
                Book Your Tour
              </Link>
              <Link className="btn btn-outline" to="/tours">
                View All Tours
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section video-band" id="videos">
        <div className="container">
          <SectionHeading
            light
            eyebrow="Real trail action"
            title="TikTok video gallery"
            text="Seven clips from @american_atv_adventures. They play from this site — press play and use the sound button."
          />
          <Carousel>
            {clips.map((clip) => (
              <VideoCard key={clip.id} clip={clip} />
            ))}
          </Carousel>
          <div className="hero-actions center video-links">
            <Link className="btn btn-white" to="/videos">
              Open the full gallery
            </Link>
            <a className="btn btn-tiktok" href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer">
              @american_atv_adventures on TikTok
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="visit">
        <div className="container find-grid">
          <div>
            <SectionHeading
              eyebrow="Find us near Atlanta"
              title="Fairburn, Georgia"
              text="A short drive south of Atlanta, with free parking and trails a few minutes from the meet-up. Directions come with your booking confirmation."
            />
            <ul className="visit-points">
              <li>
                <strong>15 min</strong> from Atlanta
              </li>
              <li>
                <strong>Free</strong> parking
              </li>
              <li>
                <strong>5 min</strong> to the trails
              </li>
            </ul>
            <h3 className="hours-label">Operating hours</h3>
            <ul className="hours-list light">
              {hours.map((row) => (
                <li key={row.day}>
                  <span>{row.day}</span>
                  <span className={row.time === "Closed" ? "closed" : ""}>{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="hint">Reservations required. No walk-ins. Call to confirm a time.</p>
            <div className="hero-actions">
              <a className="btn btn-navy" href={MAPS_HREF} target="_blank" rel="noopener noreferrer">
                Get Directions
              </a>
              <Link className="btn btn-orange" to="/contact">
                Book Now
              </Link>
            </div>
            <p className="contact-line">
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              <span aria-hidden="true"> · </span>
              <a href="mailto:americanatvadventures@gmail.com">americanatvadventures@gmail.com</a>
            </p>
          </div>
          <aside className="locale-card">
            <div className="locale-map" aria-hidden="true">
              <span className="pin pin-city">Atlanta</span>
              <span className="road" />
              <span className="pin pin-shop">Fairburn</span>
              <span className="drive-time">about 15 minutes south</span>
            </div>
            <h3>Meet in Fairburn</h3>
            <p>
              We are in the Atlanta metro, not downtown. The exact pin and parking notes are sent when your
              ride is confirmed.
            </p>
            <a className="btn btn-navy" href={MAPS_HREF} target="_blank" rel="noopener noreferrer">
              Open Fairburn in Maps
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

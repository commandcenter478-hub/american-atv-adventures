import { useSearchParams } from "react-router-dom";
import { BookingForm, DocumentTitle, HoursList } from "../components/Blocks";
import { Leaves, Pines } from "../components/Layout";
import { IconMail, IconPhone, IconPin } from "../components/Icons";
import { EMAIL, EMAIL_HREF, MAPS_HREF, PHONE_DISPLAY, PHONE_HREF } from "../data";

export function Contact() {
  const [params] = useSearchParams();
  const tour = params.get("tour") ?? "general";

  return (
    <>
      <DocumentTitle title="Contact" />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <Leaves />
          <Pines />
        </div>
        <div className="container page-hero-copy">
          <p className="eyebrow light">Reservations</p>
          <h1>Contact us</h1>
          <p className="lede">
            Ready to book, or just checking a date? Call, email, or send the request below. A ride is
            confirmed when the shop says so.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="form-card">
            <h2>Send a message</h2>
            <BookingForm key={tour} />
          </div>
          <aside className="contact-aside">
            <a className="touch-card" href={PHONE_HREF}>
              <IconPhone />
              <span>
                <strong>Phone</strong>
                <span>{PHONE_DISPLAY}</span>
                <small>Fastest way to check availability</small>
              </span>
            </a>
            <a className="touch-card" href={EMAIL_HREF}>
              <IconMail />
              <span>
                <strong>Email</strong>
                <span>{EMAIL}</span>
                <small>We respond within 24 hours</small>
              </span>
            </a>
            <a className="touch-card" href={MAPS_HREF} target="_blank" rel="noopener noreferrer">
              <IconPin />
              <span>
                <strong>Location</strong>
                <span>Fairburn, GA</span>
                <small>About 15 minutes from Atlanta</small>
              </span>
            </a>
            <div className="hours-card">
              <h2>Operating hours</h2>
              <HoursList tone="dark" />
              <p>Reservations required. Walk-ins are not available. Wednesday is closed.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

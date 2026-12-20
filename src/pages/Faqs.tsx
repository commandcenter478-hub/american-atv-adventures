import { Link } from "react-router-dom";
import { DocumentTitle, FaqList } from "../components/Blocks";
import { Leaves, Pines } from "../components/Layout";
import { PHONE_DISPLAY, PHONE_HREF } from "../data";

export function Faqs() {
  return (
    <>
      <DocumentTitle title="FAQs" />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <Leaves />
          <Pines />
        </div>
        <div className="container page-hero-copy">
          <p className="eyebrow light">Before you book</p>
          <h1>Frequently asked questions</h1>
          <p className="lede">
            Age, what to wear, weather, the deposit, and how a reservation actually gets confirmed.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container faq-wrap">
          <FaqList />
        </div>
      </section>
      <section className="section tight">
        <div className="container">
          <div className="cta-band">
            <h2>Still have questions?</h2>
            <p>Call the shop or send a note. We’ll answer before you pick a date.</p>
            <div className="hero-actions center">
              <Link className="btn btn-orange" to="/contact">
                Contact Us
              </Link>
              <a className="btn btn-outline" href={PHONE_HREF}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/Blocks";
import { Leaves, Pines } from "../components/Layout";
import { bring, equipment, posterSrc, protocols } from "../data";

export function Safety() {
  return (
    <>
      <DocumentTitle title="Safety & Equipment" />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <Leaves />
          <Pines />
        </div>
        <div className="container split-hero">
          <div className="page-hero-copy">
            <p className="eyebrow light">Safety first promise</p>
            <h1>Safety & equipment</h1>
            <p className="lede">
              Your safety is the priority. Every rider gets a briefing, a helmet, goggles, and a guide who
              stays with the group. Unsafe riding ends the tour.
            </p>
            <Link className="btn btn-orange" to="/" state={{ scrollTo: "policy" }}>
              Read the zero-tolerance rules
            </Link>
          </div>
          <img
            className="hero-still"
            src={posterSrc("04_riders_gearing_up_and_trails")}
            alt="Riders fastening helmets and goggles before leaving for the trail"
            width={720}
            height={1280}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">What we provide</p>
            <h2>Equipment on us</h2>
          </header>
          <div className="icon-grid">
            {equipment.map((item) => (
              <article key={item.title} className="icon-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">What you bring</p>
            <h2>Show up ready to ride</h2>
          </header>
          <div className="icon-grid three">
            {bring.map((item) => (
              <article key={item.title} className="icon-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">How a ride starts</p>
            <h2>Our safety protocols</h2>
          </header>
          <ol className="steps">
            {protocols.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

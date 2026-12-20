import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/Blocks";
import { Leaves, Pines } from "../components/Layout";
import { posterSrc } from "../data";

const timeline = [
  {
    year: "2020",
    title: "Established",
    text: "The badge says EST. 2020. Weekend rides with friends became a way to take other people out on the trails around Fairburn.",
  },
  {
    year: "Every ride",
    title: "A guide goes with you",
    text: "The shop grew into guided tours: a briefing, helmets and goggles, and someone who knows the trail in the group.",
  },
  {
    year: "Today",
    title: "Reservations only",
    text: "Riders book ahead so the group size stays right. Call, email, or send a request and the shop confirms the date.",
  },
];

export function About() {
  return (
    <>
      <DocumentTitle title="About" />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <Leaves />
          <Pines />
        </div>
        <div className="container split-hero">
          <div className="page-hero-copy">
            <p className="eyebrow light">Est. 2020</p>
            <h1>About American ATV Adventures</h1>
            <p className="lede">
              Born from a passion for the outdoors and the woods south of Atlanta. We take people riding —
              beginners included — with a guide and a hard line on safety.
            </p>
            <ul className="about-points">
              <li>Passionate about off-road adventures</li>
              <li>Committed to safety and professional guidance</li>
              <li>Respectful of the woods and the neighbors</li>
            </ul>
            <Link className="btn btn-orange" to="/tours">
              View Our Tours
            </Link>
          </div>
          <img
            className="hero-still"
            src={posterSrc("08_lets_ride_muddy_trails")}
            alt="Riders on muddy trails in the Georgia woods"
            width={720}
            height={1280}
          />
        </div>
      </section>

      <section className="section">
        <div className="container stat-band">
          <div>
            <strong>2020</strong>
            <span>Established</span>
          </div>
          <div>
            <strong>100+</strong>
            <span>Riders out on these trails</span>
          </div>
          <div>
            <strong>15 min</strong>
            <span>South of Atlanta</span>
          </div>
          <div>
            <strong>18+</strong>
            <span>Valid ID required</span>
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">Our story</p>
            <h2>From weekend rides to a guided shop</h2>
            <p>
              What started as weekend adventures with friends has grown into guided ATV tours for the
              Atlanta area. The work is simple: put licensed adults on maintained machines, tell them how
              the controls work, and ride trails we know.
            </p>
            <img
              src={posterSrc("02_creek_and_night_ride")}
              alt="Riders crossing a creek on a guided trail"
              width={720}
              height={1280}
            />
          </div>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.title}>
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="mission">
            <p className="eyebrow light">Our mission</p>
            <h2>Safe rides that get people into the woods</h2>
            <p>
              To provide safe, exciting, and memorable ATV adventures that connect people with Georgia’s
              wilderness, and leave them wanting to take care of it.
            </p>
            <Link className="btn btn-orange" to="/tours">
              View Our Tours
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}

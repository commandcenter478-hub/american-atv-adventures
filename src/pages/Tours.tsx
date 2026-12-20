import { Link } from "react-router-dom";
import { CheckList, CtaBand, DocumentTitle, GroupCallout, PolicySection } from "../components/Blocks";
import { FlagScene, Leaves, Pines } from "../components/Layout";
import { packages, posterSrc } from "../data";

export function Tours() {
  return (
    <>
      <DocumentTitle title="Tours & Packages" />
      <section className="page-hero is-center">
        <div className="hero-bg" aria-hidden="true">
          <Leaves />
          <span className="orb orb-a" />
          <span className="orb orb-b" />
          <Pines />
        </div>
        <FlagScene />
        <div className="container page-hero-copy">
          <h1>Our ATV Adventures</h1>
          <p className="lede">
            Choose from our exciting tours designed for couples, friends, families, and private groups. All
            rides are 45 minutes – 1 hour with expert guides.
          </p>
          <div className="hero-stats">
            <div>
              <strong>– 1 Hour</strong>
              <span>Tour duration</span>
            </div>
            <div>
              <strong>$150</strong>
              <span>1 per person · 1 four wheeler</span>
            </div>
            <div>
              <strong>15 min</strong>
              <span>Buffer between rides</span>
            </div>
          </div>
          <div className="deposit-slab">
            A $250 refundable deposit is required per booking in the event of a wrecked or flipped ATV. The
            fee is $250.
          </div>
        </div>
      </section>

      <section className="section after-slab">
        <div className="container stack">
          <GroupCallout />
          <div className="package-list">
            {packages.map((item) => (
              <article key={item.slug} className="package">
                <div className="package-media">
                  <img src={posterSrc(item.file)} alt={item.alt} width={720} height={1280} />
                  <span className={`badge badge-${item.tone}`}>{item.badge}</span>
                  <span className="price-flag">${item.price}</span>
                </div>
                <div className="package-body">
                  <h2>{item.title}</h2>
                  <p className="people-line">{item.people}</p>
                  <p>{item.details}</p>
                  <h3>What’s included</h3>
                  <CheckList items={item.includes} />
                  <dl className="specs">
                    <div>
                      <dt>Duration</dt>
                      <dd>{item.duration}</dd>
                    </div>
                    <div>
                      <dt>Group size</dt>
                      <dd>{item.group}</dd>
                    </div>
                    <div>
                      <dt>Difficulty</dt>
                      <dd>{item.difficulty}</dd>
                    </div>
                    <div>
                      <dt>Age</dt>
                      <dd>{item.age}</dd>
                    </div>
                  </dl>
                  <Link className={`btn btn-${item.ctaTone}`} to={`/contact?tour=${item.slug}`}>
                    {item.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PolicySection />
      <CtaBand />
    </>
  );
}

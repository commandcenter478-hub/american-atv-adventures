import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/Blocks";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../data";

const pages = {
  privacy: {
    title: "Privacy",
    lede: "What this site does with the details you type into the booking form.",
    blocks: [
      {
        h: "A brochure, not a booking database",
        p: "This website is a static page for American ATV Adventures in Fairburn, Georgia. The booking form does not send your details to a server. When you submit, you see a confirmation on your device. Nothing is stored by the site.",
      },
      {
        h: "How a request actually reaches the shop",
        p: "Call (404) 610-2719 or email americanatvadventures@gmail.com. The “Email this request” button opens your email app with the form filled in. The shop only receives what you choose to send.",
      },
      {
        h: "What the shop does with it",
        p: "Phone calls and emails are used to answer questions and schedule rides: your name, date, group size, and whatever else you include. Don’t send payment card numbers through the form or email.",
      },
    ],
  },
  terms: {
    title: "Terms",
    lede: "The rules that come with a ride. Booking means you agree to them.",
    blocks: [
      {
        h: "Who can ride",
        p: "Riders must be 18 or older with a valid driver’s license. IDs are checked on arrival. The weight limit is 250 pounds, and you must be able to reach the controls.",
      },
      {
        h: "Prices and the deposit",
        p: "Tours are $150 for one rider, $300 for two, and $450 for three. One ATV per person, about 45–60 minutes. Parties of 4 or more call for a time. A $250 refundable deposit is required per booking and is charged only if an ATV is wrecked or flipped ($250 per damaged ATV).",
      },
      {
        h: "Cancellations and weather",
        p: "Cancel at least 24 hours ahead for a full refund. Inside 24 hours, the deposit is forfeited. Light rain can still be a ride day. Thunderstorms, heavy rain, and other dangerous conditions are rescheduled.",
      },
      {
        h: "Conduct",
        p: "No alcohol or drugs. No harassment. Wear the safety gear. No stunts, racing, or intentional collisions. A violation ends the tour with no refund and can include a ban or a call to law enforcement.",
      },
      {
        h: "Waiver and insurance",
        p: "Every rider signs a liability waiver. The company carries business insurance. You are responsible for your own medical insurance. This page does not take payment and does not hold a spot until the shop confirms it.",
      },
    ],
  },
  cookies: {
    title: "Cookies",
    lede: "This site does not run analytics or advertising cookies.",
    blocks: [
      {
        h: "What we set",
        p: "The site does not set analytics, advertising, or preference cookies. Fonts, photos, and videos are files on this site. There is no third-party tracker in the page.",
      },
      {
        h: "Links you choose",
        p: "Phone, email, maps, TikTok, Instagram, Facebook, and YouTube open only if you click them. Those sites have their own policies.",
      },
    ],
  },
} as const;

export function Legal({ which }: { which: keyof typeof pages }) {
  const page = pages[which];
  return (
    <>
      <DocumentTitle title={page.title} />
      <section className="section">
        <div className="container prose">
          <p className="eyebrow">{page.title}</p>
          <h1>{page.title}</h1>
          <p className="lede-dark">{page.lede}</p>
          {page.blocks.map((block) => (
            <section key={block.h}>
              <h2>{block.h}</h2>
              <p>{block.p}</p>
            </section>
          ))}
          <p>
            Questions: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> or <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <p>
            <Link to="/">Back home</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <DocumentTitle title="Page not found" />
      <section className="section">
        <div className="container not-found">
          <p className="eyebrow">404</p>
          <h1>We can’t find that page.</h1>
          <p>Head home, or call the shop and we’ll point you to the right ride.</p>
          <div className="hero-actions">
            <Link className="btn btn-navy" to="/">
              Back home
            </Link>
            <a className="btn btn-orange" href={PHONE_HREF}>
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

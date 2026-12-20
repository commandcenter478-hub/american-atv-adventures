import { DocumentTitle, SectionHeading } from "../components/Blocks";
import { VideoCard } from "../components/Media";
import { Leaves, Pines } from "../components/Layout";
import { SOCIAL, clips } from "../data";

export function Videos() {
  return (
    <>
      <DocumentTitle title="Trail Videos" />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <Leaves />
          <Pines />
        </div>
        <div className="container page-hero-copy">
          <p className="eyebrow light">@american_atv_adventures</p>
          <h1>Real trail action</h1>
          <p className="lede">
            Eight rides from the shop’s TikTok. Vertical clips, poster frames, and play and sound controls.
            View counts are the TikTok totals from December 2026.
          </p>
          <a className="btn btn-tiktok" href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer">
            Watch @american_atv_adventures on TikTok
          </a>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Gallery"
            title="All eight clips"
            text="Press play on a clip. Starting another one pauses the rest. Sound stays off until you turn it on."
          />
          <div className="video-grid">
            {clips.map((clip) => (
              <VideoCard key={clip.id} clip={clip} detailed />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

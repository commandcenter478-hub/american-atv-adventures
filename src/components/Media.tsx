import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Clip } from "../data";
import { posterSrc, videoSrc } from "../data";
import { IconCalendar, IconPause, IconPlay, IconVolume, IconVolumeOff } from "./Icons";

type VideoCardProps = {
  clip: Clip;
  variant?: "portrait" | "hero";
  detailed?: boolean;
};

export function VideoCard({ clip, variant = "portrait", detailed = false }: VideoCardProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const instanceId = useId();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onOther = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (id !== instanceId) ref.current?.pause();
    };
    const onHide = () => {
      if (document.hidden) ref.current?.pause();
    };
    window.addEventListener("aaa-play", onOther);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("aaa-play", onOther);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [instanceId]);

  async function playFromGesture() {
    const video = ref.current;
    if (!video || failed) return;
    window.dispatchEvent(new CustomEvent("aaa-play", { detail: instanceId }));
    video.volume = 0.85;
    try {
      await video.play();
    } catch {
      video.muted = true;
      setMuted(true);
      try {
        await video.play();
      } catch {
        setFailed(true);
      }
    }
  }

  async function togglePlay() {
    const video = ref.current;
    if (!video || failed) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    await playFromGesture();
  }

  async function turnSound(on: boolean) {
    const video = ref.current;
    if (!video || failed) return;
    video.muted = !on;
    setMuted(!on);
    if (on && video.paused) await playFromGesture();
  }

  const label = `${clip.title}, ${clip.duration}`;

  return (
    <article
      className={`clip-card ${variant === "hero" ? "is-hero-card" : ""}`}
      data-testid={variant === "hero" ? "hero-video" : "video-card"}
    >
      <div
        className={`frame ${variant === "hero" ? "is-hero" : "is-portrait"}`}
        onClick={() => void togglePlay()}
      >
        <video
          ref={ref}
          src={videoSrc(clip.file)}
          poster={posterSrc(clip.file)}
          muted
          playsInline
          preload={variant === "hero" ? "metadata" : "none"}
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setProgress(0);
            if (ref.current) ref.current.currentTime = 0;
          }}
          onTimeUpdate={() => {
            const video = ref.current;
            if (!video || !Number.isFinite(video.duration) || video.duration === 0) return;
            setProgress(video.currentTime / video.duration);
          }}
          onError={() => setFailed(true)}
        />
        <span className="views-pill" aria-hidden="true">
          {clip.views} views
        </span>
        <button
          type="button"
          className="sound-btn"
          aria-pressed={!muted}
          aria-label={muted ? `Turn sound on for ${clip.title}` : `Turn sound off for ${clip.title}`}
          onClick={(event) => {
            event.stopPropagation();
            void turnSound(muted);
          }}
        >
          {muted ? <IconVolumeOff /> : <IconVolume />}
          <span>{muted ? "Sound" : "On"}</span>
        </button>
        {!playing && !failed && (
          <button
            type="button"
            className="big-play"
            aria-label={`Play ${label}`}
            onClick={(event) => {
              event.stopPropagation();
              void togglePlay();
            }}
          >
            <IconPlay />
            <span>Play</span>
          </button>
        )}
        {failed && <p className="play-failed">This clip didn’t load. Refresh and try again.</p>}
        {variant === "hero" && (
          <Link to="/contact" className="hero-book" onClick={(event) => event.stopPropagation()}>
            <IconCalendar /> Book Now
          </Link>
        )}
        {playing && (
          <div className="control-bar" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="icon-btn"
              aria-label={`Pause ${clip.title}`}
              onClick={() => void togglePlay()}
            >
              <IconPause />
            </button>
            <span className="time-label">{clip.duration}</span>
          </div>
        )}
        <span className="progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </span>
      </div>
      <div className="clip-meta">
        <h3>{clip.title}</h3>
        <p className="clip-stats">
          <span>{clip.views} views on TikTok</span>
          <span>{clip.likes} likes</span>
          <span>{clip.duration}</span>
        </p>
        {detailed && <p className="clip-blurb">{clip.blurb}</p>}
      </div>
    </article>
  );
}

export function Carousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollByDir = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 260), behavior: "smooth" });
  };

  return (
    <div className="carousel">
      <button
        type="button"
        className="carousel-btn prev"
        aria-label="Previous videos"
        disabled={atStart}
        onClick={() => scrollByDir(-1)}
      >
        ‹
      </button>
      <div className="carousel-track" ref={ref}>
        {children}
      </div>
      <button
        type="button"
        className="carousel-btn next"
        aria-label="Next videos"
        disabled={atEnd}
        onClick={() => scrollByDir(1)}
      >
        ›
      </button>
    </div>
  );
}

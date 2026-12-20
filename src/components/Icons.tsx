import type { ReactNode } from "react";

type IconProps = { className?: string };

function Svg({
  className,
  children,
  filled = false,
}: IconProps & { children: ReactNode; filled?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </Svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 3h3l1.6 4.2-2 1.2a12 12 0 0 0 5 5l1.2-2L20 13v3a2 2 0 0 1-2 2A15 15 0 0 1 5 5a2 2 0 0 1 2-2z" />
    </Svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </Svg>
  );
}

export function IconPin(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </Svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v5l3 2" />
    </Svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12.5 9.2 17 19 7" />
    </Svg>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <Svg {...props} filled>
      <path d="M8 5.8v12.4L19 12 8 5.8z" />
    </Svg>
  );
}

export function IconPause(props: IconProps) {
  return (
    <Svg {...props} filled>
      <rect x="6.5" y="5" width="3.4" height="14" rx="1" />
      <rect x="14.1" y="5" width="3.4" height="14" rx="1" />
    </Svg>
  );
}

export function IconVolume(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 10h3.2L12 6.5v11L7.2 14H4v-4z" />
      <path d="M16 9.2a4 4 0 0 1 0 5.6" />
    </Svg>
  );
}

export function IconVolumeOff(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 10h3.2L12 6.5v11L7.2 14H4v-4z" />
      <path d="M16 10l4 4M20 10l-4 4" />
    </Svg>
  );
}

export function IconChevron(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  );
}

export function IconWarning(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4 21.2 20H2.8L12 4z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </Svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3 19 6v6c0 4.4-2.9 7.3-7 8.8C7.9 19.3 5 16.4 5 12V6l7-3z" />
    </Svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function IconDeposit(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="15.5" cy="8" r="3.2" />
      <path d="M15.5 6.4v3.2M14.3 7.2c.3-.5.8-.7 1.3-.7.8 0 1.3.4 1.3 1s-.5.9-1.3 1.1-1.4.4-1.4 1.1.7 1 1.4 1c.5 0 1-.2 1.3-.6" />
      <path d="M8 13.5c.2-1.4 1.5-2.5 3-2.5h.4M7.5 20.5c0-2.6 2-4.5 4.6-4.5 1.6 0 2.6.6 3.4 1.6" />
      <path d="M6 14.5c-1.2.7-2 2.3-2 4.2v2h6" />
    </Svg>
  );
}

export function IconLeaf(props: IconProps) {
  return (
    <Svg {...props} filled>
      <path d="M12 2.2c.5 2.2-1 3.6-1 3.6s1.5.3 2 1.7c.5 1.3-.3 2.3-.3 2.3s1.7 0 2.4 1.3c.8 1.4-.1 2.8-1 3.2 1.4.5 2.2 1.7 1.8 3-.5 1.6-2.3 2-3 1.5.2 1.6-.5 3-1.7 3.7 1.5 2.2.4 4.6-.8 5.6-.2-1.8-.7-2.9-1.4-3.4-.2 2-1 5-1.2 5.5h-1c-.2-.5-1-3.5-1.2-5.5-.7.5-1.2 1.6-1.4 3.4-1.2-1-2.3-3.4-.8-5.6-1.2-.7-1.9-2.1-1.7-3.7.4-1.3 1.4-2 1.8-3-.9-.4-2-1.8-1-3.2.7-1.3 2.4-1.3 2.4-1.3s-.9-.9.4-2.3C7.6 6.1 9.1 6 9.1 6s.8-1.6 1.1-3.8h1.8z" />
    </Svg>
  );
}

export function IconTikTok(props: IconProps) {
  return (
    <Svg {...props} filled>
      <path d="M14 3.2c.5 2.4 1.9 4 4.2 4.4v2.5c-1.4 0-2.7-.4-3.9-1.2v6.4a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.7a2.8 2.8 0 1 0 2 2.7V3.2H14z" />
    </Svg>
  );
}

export function IconInstagram(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconFacebook(props: IconProps) {
  return (
    <Svg {...props} filled>
      <path d="M14 8.2V6.6c0-.6.4-.9 1-.9H17V3h-2.2C12.2 3 11 4.4 11 6.5v1.7H9v2.7h2V21h3v-9.1h2.2l.5-2.7H14z" />
    </Svg>
  );
}

export function IconYouTube(props: IconProps) {
  return (
    <Svg {...props} filled>
      <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10.2 15.4V9l5.2 3.2-5.2 3.2z" />
    </Svg>
  );
}

export function IconArrow(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

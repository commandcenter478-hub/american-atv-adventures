export const PHONE_DISPLAY = "(404) 610-2719";
export const PHONE_HREF = "tel:+14046102719";
export const EMAIL = "americanatvadventures@gmail.com";
export const EMAIL_HREF = "mailto:americanatvadventures@gmail.com";
export const MAPS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Fairburn%2C%20Georgia";

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/18a56kacUY/",
  instagram: "https://www.instagram.com/american.atv.adventures/",
  tiktok: "https://www.tiktok.com/@american_atv_adventures",
  youtube: "https://www.youtube.com/results?search_query=American+ATV+Adventures",
} as const;

export const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/tours", label: "Tours & Packages", end: false },
  { to: "/videos", label: "Trail Videos", end: false },
  { to: "/safety", label: "Safety & Equipment", end: false },
  { to: "/about", label: "About", end: false },
  { to: "/faqs", label: "FAQs", end: false },
  { to: "/location", label: "Location", end: false },
  { to: "/contact", label: "Contact", end: false },
] as const;

export type Clip = {
  id: string;
  file: string;
  title: string;
  views: string;
  likes: string;
  duration: string;
  blurb: string;
  posted: string;
};

export const clips: Clip[] = [
  {
    id: "01",
    file: "01_muddy_trail_reply",
    title: "Muddy trail, reservations only",
    views: "34.2K",
    likes: "2,880",
    duration: "0:21",
    blurb:
      "Follow-cam down a rutted muddy trail. Must be 18+, $150 a person, and you book ahead.",
    posted: "Nov 2026",
  },
  {
    id: "03",
    file: "03_looking_for_something_new_montage",
    title: "Something new in Atlanta",
    views: "18.7K",
    likes: "1,386",
    duration: "0:14",
    blurb:
      "Drone and trail montage for anyone looking for something new to do in Atlanta.",
    posted: "Sep 2026",
  },
  {
    id: "04",
    file: "04_riders_gearing_up_and_trails",
    title: "Gearing up, then the woods",
    views: "11.0K",
    likes: "751",
    duration: "0:56",
    blurb:
      "Helmets, goggles, and a look at the controls before the dirt trail turns muddy.",
    posted: "Aug 2026",
  },
  {
    id: "05",
    file: "05_group_lets_go_ride",
    title: "Let’s go ride",
    views: "9.6K",
    likes: "480",
    duration: "0:11",
    blurb: "The group lines up on the ATVs, arms go up, and the ride starts.",
    posted: "Oct 2026",
  },
  {
    id: "06",
    file: "06_tag_the_person_trails",
    title: "Tag the person",
    views: "5.3K",
    likes: "437",
    duration: "0:14",
    blurb: "Paved cuts, dirt ruts, and wooded paths at dusk around Atlanta.",
    posted: "Sep 2026",
  },
  {
    id: "07",
    file: "07_birthday_party_group",
    title: "Birthday group ride",
    views: "5.1K",
    likes: "149",
    duration: "0:41",
    blurb: "A birthday group lines up, then rolls through mud and water.",
    posted: "Apr 2026",
  },
  {
    id: "08",
    file: "08_lets_ride_muddy_trails",
    title: "Let’s ride the mud",
    views: "3.0K",
    likes: "27",
    duration: "0:15",
    blurb: "Orange and dark ATVs on red-dirt trails and green wooded paths.",
    posted: "Jun 2026",
  },
];

export const heroClip = clips[0];

/** Relative to the document base so media loads under `/american-atv-adventures/` and `/`. */
export function mediaUrl(file: string) {
  return `./media/${file}`;
}

export function posterSrc(file: string) {
  return mediaUrl(`${file}_poster.jpg`);
}

export function videoSrc(file: string) {
  return mediaUrl(`${file}.mp4`);
}

export const hours = [
  { day: "Monday", time: "11:00 AM – 4:00 PM" },
  { day: "Tuesday", time: "11:00 AM – 4:00 PM" },
  { day: "Wednesday", time: "Closed" },
  { day: "Thursday", time: "11:00 AM – 4:00 PM" },
  { day: "Friday", time: "4:00 PM – 6:00 PM" },
  { day: "Saturday", time: "1:00 PM – 6:00 PM" },
  { day: "Sunday", time: "1:00 PM – 6:00 PM" },
] as const;

export const reasons = [
  {
    title: "Safety First",
    file: "04_riders_gearing_up_and_trails",
    alt: "Riders putting on helmets and goggles before a trail ride",
    text: "Helmets, goggles, a briefing, and a guide on every ride. Gear is checked before the engine starts.",
  },
  {
    title: "Expert Guides",
    file: "05_group_lets_go_ride",
    alt: "A group of riders lined up on ATVs",
    text: "Guides who know these Fairburn trails and keep the pace matched to the group.",
  },
  {
    title: "Scenic Trails",
    file: "06_tag_the_person_trails",
    alt: "ATVs riding a wooded dirt trail near Atlanta",
    text: "Wooded two-tracks and red-dirt ruts about 15 minutes south of Atlanta.",
  },
  {
    title: "Beginner Friendly",
    file: "01_muddy_trail_reply",
    alt: "ATVs riding a muddy, rutted trail",
    text: "No experience needed. You get instruction on the controls before the wheels turn.",
  },
  {
    title: "Memorable Experience",
    file: "07_birthday_party_group",
    alt: "A birthday group lined up on ATVs",
    text: "Birthdays, friends, and first-time riders. Most people leave muddy and already planning the next one.",
  },
] as const;

export type Package = {
  slug: "one" | "two" | "three";
  title: string;
  price: number;
  badge: string;
  tone: "navy" | "orange" | "rust";
  people: string;
  summary: string;
  details: string;
  includes: string[];
  duration: string;
  group: string;
  difficulty: string;
  age: string;
  cta: string;
  ctaTone: "green" | "orange";
  file: string;
  alt: string;
};

export const packages: Package[] = [
  {
    slug: "two",
    title: "2 Single Riders Adventure Tour",
    price: 300,
    badge: "Most Popular",
    tone: "navy",
    people: "2 people · 2 ATVs",
    summary:
      "Perfect for couples or friends. One ATV per person — this booking is two people and two machines.",
    details:
      "Share the trail with someone you actually want beside you. A guide leads, you each get your own ATV, and the ride runs about an hour.",
    includes: [
      "1 hour guided tour",
      "Professional guide",
      "Safety equipment",
      "Brief training session",
      "Premium ATV rental",
      "Scenic trail access",
    ],
    duration: "1 hour",
    group: "2 people",
    difficulty: "Beginner",
    age: "18+ with license",
    cta: "Book This Adventure",
    ctaTone: "green",
    file: "05_group_lets_go_ride",
    alt: "Riders lined up together on ATVs before a group ride",
  },
  {
    slug: "one",
    title: "1 Single Rider Private Tour",
    price: 150,
    badge: "Private Experience",
    tone: "orange",
    people: "1 person · 1 ATV",
    summary:
      "Your own guide and your own ATV. This booking is for one rider only.",
    details:
      "A private hour for one person: dedicated guide, instruction at your pace, and a trail picked for how you want to ride.",
    includes: [
      "1 hour private tour",
      "Dedicated guide",
      "All safety equipment",
      "Personalized instruction",
      "Premium ATV rental",
      "Flexible trail selection",
    ],
    duration: "1 hour",
    group: "1 person",
    difficulty: "Customizable",
    age: "18+ with license",
    cta: "Schedule Private Tour",
    ctaTone: "orange",
    file: "08_lets_ride_muddy_trails",
    alt: "A rider on a muddy red-dirt trail through the woods",
  },
  {
    slug: "three",
    title: "3 Single Riders Adventure Tour",
    price: 450,
    badge: "Group Adventure",
    tone: "rust",
    people: "3 people · 3 ATVs",
    summary:
      "Three friends, three ATVs, one guided hour. One machine per person.",
    details:
      "The same guided trail ride as the pair’s tour, set up for three riders who each want their own ATV.",
    includes: [
      "1 hour guided tour",
      "Professional guide",
      "Safety equipment",
      "Brief training session",
      "Premium ATV rental",
      "Scenic trail access",
    ],
    duration: "1 hour",
    group: "3 people",
    difficulty: "Beginner",
    age: "18+ with license",
    cta: "Book This Adventure",
    ctaTone: "green",
    file: "07_birthday_party_group",
    alt: "Three or more riders on ATVs during a birthday outing",
  },
];

export function packageBySlug(slug: string | null) {
  return packages.find((item) => item.slug === slug);
}

export const faqs = [
  {
    q: "What is the minimum age to ride?",
    a: "Every rider must be at least 18 and bring a valid driver’s license. IDs are checked when you arrive.",
  },
  {
    q: "Do I need ATV experience?",
    a: "No. Beginners are welcome. Every tour starts with a safety briefing and instruction on how the ATV works before you ride.",
  },
  {
    q: "What should I wear and bring?",
    a: "Wear long pants, long sleeves, and closed-toe shoes — boots are best. Skip loose clothing. Bring your license, water, sunscreen, and sunglasses. We provide helmets and goggles. A camera is optional.",
  },
  {
    q: "How long is a tour, and what is included?",
    a: "Rides run about 45 minutes to 1 hour. Included: an ATV, helmet and goggles, a professional guide, safety training, and the scenic trails.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Cancel at least 24 hours ahead for a full refund. Less than 24 hours forfeits the deposit. If we cancel for weather, you can reschedule.",
  },
  {
    q: "Do you ride in bad weather?",
    a: "Light rain is fine — mud is part of the ride. We cancel for thunderstorms, heavy rain, and other dangerous conditions.",
  },
  {
    q: "Are there weight or height limits?",
    a: "Riders up to 250 pounds. There is no set height limit. You do need to reach the controls comfortably and stay seated properly. If you are unsure about fit, call before you book.",
  },
  {
    q: "How do I reserve?",
    a: "Reservations are required. We do not take walk-ins. Call (404) 610-2719, email americanatvadventures@gmail.com, or send a request from the contact page. A spot is held when the shop confirms it.",
  },
  {
    q: "How does the $250 deposit work?",
    a: "A $250 refundable deposit is required per booking. It is charged only if an ATV is wrecked or flipped — $250 per damaged ATV. Otherwise it is fully refundable.",
  },
  {
    q: "What is the difference between the tours?",
    a: "The $150 tour is one rider with a dedicated guide. The $300 tour is two riders, one ATV each. The $450 tour is three riders, one ATV each. Every option is a guided ride of about an hour. Parties of 4 or more should call so we can set a time.",
  },
  {
    q: "Is insurance included?",
    a: "Every rider signs a liability waiver. The company carries business insurance. You are responsible for your own medical coverage. Check your policy before you come out.",
  },
] as const;

export const equipment = [
  {
    title: "Helmets",
    text: "Provided for every rider and sanitized after each use.",
  },
  {
    title: "Safety goggles",
    text: "Impact-resistant eye protection for dust, debris, and sun.",
  },
  {
    title: "Serviced ATVs",
    text: "Machines we maintain, with one ATV per rider on these tours.",
  },
  {
    title: "First aid",
    text: "Guides carry a kit and a way to call for help.",
  },
] as const;

export const bring = [
  {
    title: "The right clothes",
    text: "Long pants, long sleeves, and closed-toe shoes or boots. Nothing loose that can catch.",
  },
  {
    title: "A valid license",
    text: "You must be 18 or older. We check ID when you arrive.",
  },
  {
    title: "Water and a snack",
    text: "Georgia afternoons get warm. Bring water. A snack is welcome.",
  },
  {
    title: "Sun protection",
    text: "Sunscreen and sunglasses. The woods are shady in stretches and open in others.",
  },
  {
    title: "A camera, if you want",
    text: "Optional. Secure it. You will not be holding a phone on the bars while you ride.",
  },
  {
    title: "A steady attitude",
    text: "Follow the guide, the spacing, and the rules. That is the whole ride.",
  },
] as const;

export const protocols = [
  {
    n: "1",
    title: "Pre-ride briefing",
    text: "Every ride starts with the plan: controls, spacing, terrain, and the rules.",
  },
  {
    n: "2",
    title: "Equipment check",
    text: "Helmets and goggles are checked before anyone starts an ATV.",
  },
  {
    n: "3",
    title: "Guided only",
    text: "A guide stays with the group. These are guided tours, not solo rentals you take off-site.",
  },
  {
    n: "4",
    title: "Ready if something happens",
    text: "Guides carry first aid and a way to reach help. Reckless riding ends the tour.",
  },
] as const;

export const scenicViews = [
  {
    file: "scenic-georgia-trail.jpg",
    title: "Georgia pine woods",
    text: "A red-clay trail winding through tall pines at golden hour.",
    alt: "Golden-hour red-clay trail winding through Georgia pine woods",
  },
  {
    file: "scenic-bald-eagle.jpg",
    title: "Bald eagle",
    text: "A bald eagle over a sunlit Georgia pine forest ridge.",
    alt: "Bald eagle soaring over a sunlit Georgia pine forest ridge",
  },
  {
    file: "scenic-whitetail-deer.jpg",
    title: "White-tailed deer",
    text: "A buck and doe beside a wooded Georgia trail.",
    alt: "White-tailed buck and doe beside a wooded Georgia trail",
  },
] as const;

export const trailFeatures = [
  {
    title: "Natural beauty",
    text: "Woods and red dirt just south of the city.",
    file: "03_looking_for_something_new_montage",
    alt: "ATVs on a wooded trail just south of Atlanta",
  },
  {
    title: "Trails we know",
    text: "Routes the guides ride often, from dirt ruts to wooded paths.",
    file: "06_tag_the_person_trails",
    alt: "ATVs on a wooded dirt trail",
  },
  {
    title: "Worth a photo",
    text: "The lineup before you roll out.",
    file: "05_group_lets_go_ride",
    alt: "Riders posing with ATVs before the tour",
  },
  {
    title: "All skill levels",
    text: "Instruction first, then a pace that fits the people on the machines.",
    file: "01_muddy_trail_reply",
    alt: "ATVs following a muddy trail",
  },
] as const;

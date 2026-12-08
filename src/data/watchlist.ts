export type Category =
  | "Decent"
  | "Certified Smashers"
  | "Mainstream Consumption"
  | "Monitoring";

export type WatchRecord = {
  title: string;
  year?: number;
  episodes?: number;
  format: "TV series" | "OVA" | "Film";
  studio?: string;
  category: Category;
  status: "Completed" | "Monitoring";
  rating: number;
  classified?: boolean;
  favorite?: boolean;
  review: string;
};

export const categories: Category[] = [
  "Decent",
  "Certified Smashers",
  "Mainstream Consumption",
  "Monitoring",
];

type Entry = Omit<WatchRecord, "category" | "status">;

const decent: Entry[] = [
  { title: "Genocyber", year: 1994, episodes: 5, format: "OVA", studio: "Artmic", rating: 9,
    review: "Bioweapon goes off the leash and levels a city. Collateral metrics exemplary. Watched twice for calibration." },
  { title: "Cyber City Oedo 808", year: 1990, episodes: 3, format: "OVA", studio: "Madhouse", rating: 8,
    review: "Convicts on explosive collars doing police work. A sound management model. Arasaka should take notes." },
  { title: "Ghost in the Shell", year: 1995, format: "Film", studio: "Production I.G", rating: 10,
    review: "Ninety-odd minutes on whether a full conversion still has a self. Answer: irrelevant, provided the chassis performs." },
  { title: "Bubblegum Crisis", year: 1987, episodes: 8, format: "OVA", studio: "AIC", rating: 8,
    review: "Hardsuits versus rogue boomers. Corporate response time unrealistically slow. Soundtrack acceptable." },
  { title: "Armored Trooper Votoms", year: 1983, episodes: 52, format: "TV series", studio: "Sunrise", rating: 9,
    review: "Disposable mechs, disposable pilots, one soldier too stubborn to die. Relatable." },
  { title: "Violence Jack", year: 1986, episodes: 3, format: "OVA", rating: 7,
    review: "Excessive even by my standards. Logged for reference purposes only." },
  { title: "Battle Angel", year: 1993, episodes: 2, format: "OVA", studio: "Madhouse", rating: 8,
    review: "Scrapyard cyborg rebuilt from a head and a grudge. Two episodes. Insufficient runtime." },
  { title: "Hellsing Ultimate", year: 2006, episodes: 10, format: "OVA", studio: "Satelight / Madhouse / Graphinica", rating: 9,
    review: "An unkillable asset deployed against an entire army. Exactly how deployments should go." },
  { title: "Redline", year: 2009, format: "Film", studio: "Madhouse", rating: 9,
    review: "Hand-drawn engines and zero regard for safety regulations. Audio levels approved." },
];

const smashers: Entry[] = [
  { title: "K-On!", year: 2009, episodes: 13, format: "TV series", studio: "Kyoto Animation", rating: 8,
    review: "Club meetings consist of cake. Combat applications: none. Rewatched anyway." },
  { title: "Lucky Star", year: 2007, episodes: 24, format: "TV series", studio: "Kyoto Animation", rating: 7,
    review: "Twenty minutes on the correct way to eat a choco cornet. Optical sensors did not look away." },
  { title: "Bocchi the Rock!", year: 2022, episodes: 12, format: "TV series", studio: "CloverWorks", rating: 10, favorite: true,
    review: "The pink one requires extensive psychological maintenance. Exceptional performance nonetheless." },
  { title: "My Little Sister Can't Be This Cute", year: 2010, episodes: 12, format: "TV series", studio: "AIC Build", rating: 6,
    review: "Family conflict over hidden hobbies. Purge this entry if anyone at Arasaka asks." },
  { title: "Nichijou", year: 2011, episodes: 26, format: "TV series", studio: "Kyoto Animation", rating: 9,
    review: "The android with the wind-up key is a design worth studying. Purely technical interest." },
  { title: "Sailor Moon", year: 1992, episodes: 46, format: "TV series", studio: "Toei Animation", rating: 7,
    review: "Transformation sequences take longer than the fights. Inefficient. Watched all of it." },
  { title: "Girls und Panzer", year: 2012, episodes: 12, format: "TV series", studio: "Actas", rating: 8,
    review: "Armored warfare as a school sport. Tactics surprisingly sound. Classification maintained." },
  { title: "Azumanga Daioh", year: 2002, episodes: 26, format: "TV series", studio: "J.C.Staff", rating: 8,
    review: "Nothing happens for twenty-six episodes. Downtime between contracts accounted for." },
  { title: "My Dress-Up Darling", year: 2022, episodes: 12, format: "TV series", studio: "CloverWorks", rating: 8,
    review: "Detailed coverage of costume fabrication. Relevant to chassis maintenance. That is the official reason." },
];

const mainstream: Entry[] = [
  { title: "Chainsaw Man", year: 2022, episodes: 12, format: "TV series", studio: "MAPPA", rating: 9,
    review: "Man fuses with power tool, works for a government agency on poor terms. A cautionary tale about contracts." },
  { title: "Jujutsu Kaisen", year: 2020, episodes: 24, format: "TV series", studio: "MAPPA", rating: 8,
    review: "Choreography efficient. Too much talking before the killing blow." },
  { title: "Demon Slayer", year: 2019, episodes: 26, format: "TV series", studio: "ufotable", rating: 7,
    review: "Visual output high. The protagonist apologizes to his targets. Unnecessary." },
  { title: "Solo Leveling", year: 2024, episodes: 12, format: "TV series", studio: "A-1 Pictures", rating: 7,
    review: "Weakest operative upgrades until nothing can touch him. Familiar career path." },
  { title: "Frieren: Beyond Journey's End", year: 2023, episodes: 28, format: "TV series", studio: "Madhouse", rating: 9,
    review: "An immortal outlives her whole team and keeps working. No further comment." },
  { title: "Dandadan", year: 2024, episodes: 12, format: "TV series", studio: "Science SARU", rating: 8,
    review: "Aliens, ghosts and high-school romance at full volume. Threat assessment: chaotic." },
  { title: "One Piece", year: 1999, format: "TV series", studio: "Toei Animation", rating: 7,
    review: "Episode count exceeds most combat deployments. Progress logged in installments." },
  { title: "Spy x Family", year: 2022, episodes: 25, format: "TV series", studio: "Wit Studio / CloverWorks", rating: 8,
    review: "Spy, assassin and telepath posing as a family. The assassin is the only competent one." },
  { title: "The Apothecary Diaries", year: 2023, episodes: 24, format: "TV series", studio: "Toho Animation Studio / OLM", rating: 8,
    review: "Palace intrigue solved with toxicology. Methods noted." },
];

const monitoring: Entry[] = [
  { title: "Black Clover Season 2", format: "TV series", studio: "Pierrot", rating: 0,
    review: "Volume of shouting under review. Assessment pending." },
  { title: "Steel Ball Run: JoJo's Bizarre Adventure", format: "TV series", studio: "David Production", rating: 0,
    review: "Cross-continent horse race. Monitoring for spin-based weapons research." },
  { title: "Blue Box Season 2", format: "TV series", studio: "Telecom Animation Film", rating: 0,
    review: "Badminton and unspoken feelings. Surveillance continues, reluctantly." },
  { title: "Ranma ½ Season 3", format: "TV series", studio: "MAPPA", rating: 0,
    review: "Subject changes form when splashed with water. Conversion technology of interest." },
  { title: "Tokyo Revengers: War of the Three Titans Arc", format: "TV series", studio: "Liden Films", rating: 0,
    review: "Gang hierarchy still being mapped. Assessment pending." },
];

export const watchlist: WatchRecord[] = [
  ...decent.map((e) => ({ ...e, category: "Decent" as const, status: "Completed" as const })),
  ...smashers.map((e) => ({ ...e, category: "Certified Smashers" as const, status: "Completed" as const, classified: true })),
  ...mainstream.map((e) => ({ ...e, category: "Mainstream Consumption" as const, status: "Completed" as const })),
  ...monitoring.map((e) => ({ ...e, category: "Monitoring" as const, status: "Monitoring" as const })),
];

// ponytail: naive slug; collisions would surface as a duplicate-route build error
export const slugify = (title: string) =>
  title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type Category =
  | "Full Borg Approved"
  | "Classified Guilty Pleasures"
  | "Mainstream Consumption"
  | "Currently Monitoring";

export type WatchRecord = {
  title: string;
  year?: number;
  episodes?: number;
  category: Category;
  status: "Completed" | "Monitoring";
  rating: number;
  classified?: boolean;
  favorite?: boolean;
  review: string;
};

export const categories: Category[] = [
  "Full Borg Approved",
  "Classified Guilty Pleasures",
  "Mainstream Consumption",
  "Currently Monitoring",
];

export const watchlist: WatchRecord[] = [
  ...[
    "Genocyber",
    "Cyber City Oedo 808",
    "Ghost in the Shell",
    "Bubblegum Crisis",
    "Armored Trooper Votoms",
    "Violence Jack",
    "Battle Angel",
    "Hellsing Ultimate",
    "Redline",
  ].map((title) => ({
    title,
    category: "Full Borg Approved" as const,
    status: "Completed" as const,
    rating: 9,
    review: "Approved for stress testing and repeat exposure.",
  })),
  ...[
    "K-On!",
    "Lucky Star",
    "Bocchi the Rock!",
    "My Little Sister Can't Be This Cute",
    "Nichijou",
    "Sailor Moon",
    "Girls und Panzer",
    "Azumanga Daioh",
    "My Dress-Up Darling",
  ].map((title) => ({
    title,
    category: "Classified Guilty Pleasures" as const,
    status: "Completed" as const,
    rating: title === "Bocchi the Rock!" ? 10 : 8,
    classified: true,
    favorite: title === "Bocchi the Rock!",
    review:
      title === "Bocchi the Rock!"
        ? "The pink one requires extensive psychological maintenance. Exceptional performance nonetheless."
        : "Unauthorized morale-maintenance material. Keep this record private.",
  })),
  ...[
    "Chainsaw Man",
    "Jujutsu Kaisen",
    "Demon Slayer",
    "Solo Leveling",
    "Frieren: Beyond Journey's End",
    "Dandadan",
    "One Piece",
    "Spy x Family",
    "The Apothecary Diaries",
  ].map((title) => ({
    title,
    category: "Mainstream Consumption" as const,
    status: "Completed" as const,
    rating: 8,
    review: "Widely circulated. Adequate entertainment value confirmed.",
  })),
  ...[
    "Black Clover Season 2",
    "Steel Ball Run: JoJo's Bizarre Adventure",
    "Blue Box Season 2",
    "Ranma ½ Season 3",
    "Tokyo Revengers: War of the Three Titans Arc",
  ].map((title) => ({
    title,
    category: "Currently Monitoring" as const,
    status: "Monitoring" as const,
    rating: 0,
    review: "Surveillance active. Assessment pending.",
  })),
];

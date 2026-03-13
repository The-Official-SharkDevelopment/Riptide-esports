export interface Player {
  id: number;
  gamertag: string;
  role: string;
  game: string;
  country: string;
  tracker_username: string;
  avatar: string;
  socials?: {
    twitter?: string;
    twitch?: string;
  };
}

export const roster: Player[] = [
  {
    id: 1,
    gamertag: "RiptideAqua",
    role: "IGL",
    game: "Valorant",
    country: "US",
    tracker_username: "RiptideAqua#NA1",
    avatar: "/avatars/aqua.png",
    socials: {
      twitter: "https://twitter.com/",
      twitch: "https://twitch.tv/",
    },
  },
  {
    id: 2,
    gamertag: "RiptideStorm",
    role: "Entry",
    game: "Valorant",
    country: "CA",
    tracker_username: "RiptideStorm#NA1",
    avatar: "/avatars/storm.png",
  },
  {
    id: 3,
    gamertag: "RiptideSurge",
    role: "Fragger",
    game: "Fortnite",
    country: "UK",
    tracker_username: "RiptideSurge",
    avatar: "/avatars/surge.png",
  },
];


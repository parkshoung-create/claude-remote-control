import { Channel } from "@/types/stream";

export const channels: Channel[] = [
  // Twitch 채널
  {
    id: "twitch-lck",
    name: "lck",
    displayName: "LCK (리그 오브 레전드 챔피언십 코리아)",
    platform: "twitch",
    category: "리그 오브 레전드",
    description: "한국 리그 오브 레전드 공식 방송",
  },
  {
    id: "twitch-starcraft",
    name: "starcraft",
    displayName: "StarCraft (스타크래프트)",
    platform: "twitch",
    category: "스타크래프트",
    description: "스타크래프트 공식 방송",
  },
  {
    id: "twitch-valorant",
    name: "valorant_kr",
    displayName: "VALORANT KR",
    platform: "twitch",
    category: "발로란트",
    description: "발로란트 한국 공식 방송",
  },
  {
    id: "twitch-overwatch",
    name: "overwatchleague",
    displayName: "Overwatch League",
    platform: "twitch",
    category: "오버워치",
    description: "오버워치 리그 공식 방송",
  },
  {
    id: "twitch-minecraft",
    name: "minecraft",
    displayName: "Minecraft",
    platform: "twitch",
    category: "마인크래프트",
    description: "마인크래프트 공식 채널",
  },
  // YouTube 채널
  {
    id: "youtube-lck",
    name: "UCOPqfCtNjnkBkxGpnQ2oUJg",
    displayName: "LCK YouTube",
    platform: "youtube",
    category: "리그 오브 레전드",
    description: "LCK 공식 유튜브 채널",
  },
  {
    id: "youtube-gsl",
    name: "UCipvpbM-K9KkRFQp1q9n83A",
    displayName: "GSL (글로벌 스타크래프트 리그)",
    platform: "youtube",
    category: "스타크래프트 2",
    description: "스타크래프트 2 GSL 방송",
  },
];

export const categories = [
  "전체",
  "리그 오브 레전드",
  "스타크래프트",
  "발로란트",
  "오버워치",
  "마인크래프트",
  "스타크래프트 2",
];

export const platformLabels: Record<string, string> = {
  twitch: "Twitch",
  youtube: "YouTube",
  afreeca: "AfreecaTV",
  custom: "직접 입력",
};

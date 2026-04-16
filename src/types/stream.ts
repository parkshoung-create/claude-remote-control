export type Platform = "twitch" | "youtube" | "afreeca" | "custom";

export interface Channel {
  id: string;
  name: string;
  displayName: string;
  platform: Platform;
  category: string;
  thumbnailUrl?: string;
  description?: string;
}

export interface StreamWindow {
  id: string;
  channel: Channel | null;
  customUrl?: string;
  isMuted: boolean;
  isActive: boolean;
}

export type LayoutMode = "1x1" | "2x1" | "2x2" | "3x2";

export interface StreamSession {
  windows: StreamWindow[];
  layout: LayoutMode;
  chatWindowId: string | null;
}

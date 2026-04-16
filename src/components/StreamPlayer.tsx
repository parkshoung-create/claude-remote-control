"use client";

import { Channel, Platform } from "@/types/stream";

interface StreamPlayerProps {
  channel: Channel;
  isMuted?: boolean;
  autoplay?: boolean;
  parentDomain?: string;
}

function buildEmbedUrl(
  channel: Channel,
  isMuted: boolean,
  autoplay: boolean,
  parentDomain: string,
): string {
  switch (channel.platform) {
    case "twitch":
      return (
        `https://player.twitch.tv/?channel=${encodeURIComponent(channel.name)}` +
        `&parent=${encodeURIComponent(parentDomain)}` +
        `&autoplay=${autoplay}` +
        `&muted=${isMuted}`
      );
    case "youtube":
      // YouTube Live 채널 임베드
      return (
        `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(channel.name)}` +
        `&autoplay=${autoplay ? 1 : 0}` +
        `&mute=${isMuted ? 1 : 0}` +
        `&rel=0`
      );
    case "afreeca":
      return `https://play.afreecatv.com/${encodeURIComponent(channel.name)}/embed`;
    default:
      return "";
  }
}

const PlatformBadge: Record<Platform, { label: string; color: string }> = {
  twitch: { label: "Twitch", color: "bg-purple-600" },
  youtube: { label: "YouTube", color: "bg-red-600" },
  afreeca: { label: "AfreecaTV", color: "bg-blue-500" },
  custom: { label: "직접 입력", color: "bg-zinc-600" },
};

export default function StreamPlayer({
  channel,
  isMuted = false,
  autoplay = true,
  parentDomain = "localhost",
}: StreamPlayerProps) {
  const embedUrl = buildEmbedUrl(channel, isMuted, autoplay, parentDomain);
  const badge = PlatformBadge[channel.platform];

  return (
    <div className="relative flex h-full w-full flex-col bg-zinc-950">
      {/* 채널 정보 바 */}
      <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 text-xs">
        <span className={`rounded px-1.5 py-0.5 font-semibold text-white ${badge.color}`}>
          {badge.label}
        </span>
        <span className="truncate font-medium text-zinc-200">
          {channel.displayName}
        </span>
        <span className="ml-auto shrink-0 text-zinc-500">{channel.category}</span>
      </div>

      {/* 스트림 iframe */}
      <div className="relative flex-1">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
            allow="autoplay; fullscreen"
            title={channel.displayName}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-500">
            지원하지 않는 플랫폼입니다
          </div>
        )}
      </div>
    </div>
  );
}

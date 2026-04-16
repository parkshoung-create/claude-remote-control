"use client";

import { useState } from "react";
import { Channel, StreamWindow } from "@/types/stream";
import StreamPlayer from "./StreamPlayer";
import { channels, platformLabels } from "@/data/channels";

interface StreamWindowPaneProps {
  window: StreamWindow;
  onChannelSelect: (windowId: string, channel: Channel | null) => void;
  onMuteToggle: (windowId: string) => void;
  onClose: (windowId: string) => void;
  showCloseButton?: boolean;
}

export default function StreamWindowPane({
  window: win,
  onChannelSelect,
  onMuteToggle,
  onClose,
  showCloseButton = true,
}: StreamWindowPaneProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [customPlatform, setCustomPlatform] = useState<"twitch" | "youtube">("twitch");

  function handleCustomAdd() {
    const name = customInput.trim();
    if (!name) return;
    const channel: Channel = {
      id: `custom-${Date.now()}`,
      name,
      displayName: name,
      platform: customPlatform,
      category: "직접 입력",
    };
    onChannelSelect(win.id, channel);
    setShowPicker(false);
    setCustomInput("");
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
      {/* 창이 비어있을 때 */}
      {!win.channel ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800">
            <svg
              className="h-7 w-7 text-zinc-500"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>
          <p className="text-sm text-zinc-500">채널을 선택하세요</p>

          {!showPicker ? (
            <button
              onClick={() => setShowPicker(true)}
              className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-700"
            >
              채널 추가
            </button>
          ) : (
            <div className="w-full max-w-xs space-y-3">
              {/* 빠른 채널 선택 */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-zinc-400">추천 채널</p>
                <div className="max-h-40 overflow-y-auto space-y-1 rounded-lg bg-zinc-900 p-2">
                  {channels.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => {
                        onChannelSelect(win.id, ch);
                        setShowPicker(false);
                      }}
                      className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs text-zinc-300 transition hover:bg-zinc-700"
                    >
                      <span
                        className={`shrink-0 rounded px-1 py-0.5 text-white text-[10px] font-bold ${
                          ch.platform === "twitch"
                            ? "bg-purple-600"
                            : ch.platform === "youtube"
                              ? "bg-red-600"
                              : "bg-blue-500"
                        }`}
                      >
                        {platformLabels[ch.platform]}
                      </span>
                      <span className="truncate">{ch.displayName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 직접 입력 */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-zinc-400">직접 입력</p>
                <div className="flex gap-1">
                  <select
                    value={customPlatform}
                    onChange={(e) =>
                      setCustomPlatform(e.target.value as "twitch" | "youtube")
                    }
                    className="rounded bg-zinc-800 px-2 py-1.5 text-xs text-zinc-200 border border-zinc-700 focus:outline-none"
                  >
                    <option value="twitch">Twitch</option>
                    <option value="youtube">YouTube</option>
                  </select>
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleCustomAdd()}
                    placeholder="채널명 입력"
                    className="flex-1 rounded bg-zinc-800 px-2 py-1.5 text-xs text-zinc-200 placeholder-zinc-600 border border-zinc-700 focus:outline-none focus:border-zinc-500"
                  />
                  <button
                    onClick={handleCustomAdd}
                    className="rounded bg-zinc-700 px-2 py-1.5 text-xs text-zinc-200 transition hover:bg-zinc-600"
                  >
                    추가
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowPicker(false)}
                className="w-full rounded py-1 text-xs text-zinc-500 hover:text-zinc-400"
              >
                취소
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <StreamPlayer
            channel={win.channel}
            isMuted={win.isMuted}
          />

          {/* 컨트롤 오버레이 */}
          <div className="absolute right-2 top-8 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100 hover:opacity-100 focus-within:opacity-100">
          </div>
        </>
      )}

      {/* 상단 컨트롤 버튼 */}
      <div className="absolute right-1 top-1 z-10 flex gap-1">
        {win.channel && (
          <>
            <button
              onClick={() => onMuteToggle(win.id)}
              title={win.isMuted ? "음소거 해제" : "음소거"}
              className="flex h-6 w-6 items-center justify-center rounded bg-black/60 text-zinc-300 transition hover:bg-black/80 hover:text-white"
            >
              {win.isMuted ? (
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.531V19.94a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.506-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              ) : (
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => onChannelSelect(win.id, null)}
              title="채널 변경"
              className="flex h-6 w-6 items-center justify-center rounded bg-black/60 text-zinc-300 transition hover:bg-black/80 hover:text-white"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </button>
          </>
        )}
        {showCloseButton && (
          <button
            onClick={() => onClose(win.id)}
            title="창 닫기"
            className="flex h-6 w-6 items-center justify-center rounded bg-black/60 text-zinc-300 transition hover:bg-red-600 hover:text-white"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

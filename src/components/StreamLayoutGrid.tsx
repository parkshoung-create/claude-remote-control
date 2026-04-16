"use client";

import { useCallback, useState } from "react";
import { Channel, LayoutMode, StreamWindow } from "@/types/stream";
import StreamWindowPane from "./StreamWindowPane";

const LAYOUT_CONFIGS: Record<LayoutMode, { cols: number; rows: number; count: number; label: string }> = {
  "1x1": { cols: 1, rows: 1, count: 1, label: "1화면" },
  "2x1": { cols: 2, rows: 1, count: 2, label: "2화면" },
  "2x2": { cols: 2, rows: 2, count: 4, label: "4화면" },
  "3x2": { cols: 3, rows: 2, count: 6, label: "6화면" },
};

function createWindow(id: string): StreamWindow {
  return { id, channel: null, isMuted: false, isActive: false };
}

function initWindows(count: number): StreamWindow[] {
  return Array.from({ length: count }, (_, i) => createWindow(String(i)));
}

export default function StreamLayoutGrid() {
  const [layout, setLayout] = useState<LayoutMode>("2x2");
  const [windows, setWindows] = useState<StreamWindow[]>(() =>
    initWindows(LAYOUT_CONFIGS["2x2"].count),
  );

  function handleLayoutChange(newLayout: LayoutMode) {
    const newCount = LAYOUT_CONFIGS[newLayout].count;
    setWindows((prev) => {
      if (newCount >= prev.length) {
        return [
          ...prev,
          ...Array.from({ length: newCount - prev.length }, (_, i) =>
            createWindow(String(prev.length + i)),
          ),
        ];
      }
      return prev.slice(0, newCount);
    });
    setLayout(newLayout);
  }

  const handleChannelSelect = useCallback(
    (windowId: string, channel: Channel | null) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === windowId ? { ...w, channel: channel ?? null } : w,
        ),
      );
    },
    [],
  );

  const handleMuteToggle = useCallback((windowId: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, isMuted: !w.isMuted } : w,
      ),
    );
  }, []);

  const handleClose = useCallback((windowId: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, channel: null } : w,
      ),
    );
  }, []);

  const cfg = LAYOUT_CONFIGS[layout];

  return (
    <div className="flex h-full flex-col gap-3">
      {/* 레이아웃 선택 바 */}
      <div className="flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2">
        <span className="text-xs font-medium text-zinc-400 mr-1">레이아웃</span>
        <div className="flex gap-1">
          {(Object.keys(LAYOUT_CONFIGS) as LayoutMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => handleLayoutChange(mode)}
              className={`rounded px-3 py-1 text-xs font-medium transition ${
                layout === mode
                  ? "bg-zinc-100 text-zinc-900"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              }`}
            >
              {LAYOUT_CONFIGS[mode].label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() =>
              setWindows((prev) =>
                prev.map((w) => ({ ...w, isMuted: true })),
              )
            }
            className="rounded px-2 py-1 text-xs text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-300"
          >
            전체 음소거
          </button>
          <button
            onClick={() =>
              setWindows((prev) =>
                prev.map((w) => ({ ...w, isMuted: false })),
              )
            }
            className="rounded px-2 py-1 text-xs text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-300"
          >
            전체 해제
          </button>
        </div>
      </div>

      {/* 스트림 그리드 */}
      <div
        className="flex-1 grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${cfg.cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${cfg.rows}, minmax(0, 1fr))`,
        }}
      >
        {windows.map((win) => (
          <StreamWindowPane
            key={win.id}
            window={win}
            onChannelSelect={handleChannelSelect}
            onMuteToggle={handleMuteToggle}
            onClose={handleClose}
            showCloseButton={windows.length > 1}
          />
        ))}
      </div>
    </div>
  );
}

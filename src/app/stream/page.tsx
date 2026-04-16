import StreamLayoutGrid from "@/components/StreamLayoutGrid";

export const metadata = {
  title: "방송 시청 | Claude Remote Control",
  description: "Twitch, YouTube 등 다양한 플랫폼의 방송을 멀티뷰로 시청하세요",
};

export default function StreamPage() {
  return (
    <div className="flex h-screen flex-col bg-zinc-950">
      {/* 헤더 */}
      <header className="flex shrink-0 items-center gap-3 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
        <a
          href="/"
          className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-800 text-zinc-400 transition hover:bg-zinc-700 hover:text-zinc-200"
          title="메인으로"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
        </a>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-600">
            <svg
              className="h-4 w-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold text-zinc-100">방송 시청</h1>
            <p className="text-[11px] text-zinc-500">
              Twitch · YouTube · AfreecaTV 멀티뷰
            </p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-red-900/40 px-2.5 py-1 text-[11px] font-medium text-red-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            LIVE
          </span>
        </div>
      </header>

      {/* 메인 스트림 그리드 */}
      <main className="flex-1 overflow-hidden p-3">
        <StreamLayoutGrid />
      </main>
    </div>
  );
}

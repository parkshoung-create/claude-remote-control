"use client";

export type SortOption = "archivedAt" | "createdAt" | "messageCount" | "title";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const sortLabels: Record<SortOption, string> = {
  archivedAt: "보관 날짜",
  createdAt: "생성 날짜",
  messageCount: "메시지 수",
  title: "제목",
};

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
      className="rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-blue-400 dark:focus:ring-blue-400"
    >
      {Object.entries(sortLabels).map(([key, label]) => (
        <option key={key} value={key}>
          {label}순
        </option>
      ))}
    </select>
  );
}

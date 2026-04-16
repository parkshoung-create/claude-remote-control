"use client";

import { useMemo, useState } from "react";
import { archivedConversations } from "@/data/archived-conversations";
import ConversationCard from "./ConversationCard";
import SearchBar from "./SearchBar";
import SortSelect, { SortOption } from "./SortSelect";

export default function ArchivedConversationList() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("archivedAt");

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    let results = archivedConversations;

    if (query) {
      results = results.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.preview.toLowerCase().includes(query) ||
          c.model.toLowerCase().includes(query),
      );
    }

    return [...results].sort((a, b) => {
      switch (sort) {
        case "archivedAt":
          return (
            new Date(b.archivedAt).getTime() -
            new Date(a.archivedAt).getTime()
          );
        case "createdAt":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "messageCount":
          return b.messageCount - a.messageCount;
        case "title":
          return a.title.localeCompare(b.title, "ko");
        default:
          return 0;
      }
    });
  }, [search, sort]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <SortSelect value={sort} onChange={setSort} />
      </div>

      {/* Stats */}
      <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
          />
        </svg>
        <span>
          총 {filtered.length}개의 보관된 대화
          {search && ` (검색: "${search}")`}
        </span>
      </div>

      {/* List */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              conversation={conversation}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 py-16 dark:border-zinc-700">
          <svg
            className="h-12 w-12 text-zinc-300 dark:text-zinc-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            검색 결과가 없습니다
          </p>
          <button
            onClick={() => setSearch("")}
            className="mt-2 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            검색 초기화
          </button>
        </div>
      )}
    </div>
  );
}

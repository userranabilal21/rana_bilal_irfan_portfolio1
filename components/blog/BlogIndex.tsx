"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  blogCategories,
  formatPostDate,
  getBlogCover,
  postsByDate,
  readingTime,
  type BlogCategory,
} from "@/data/blog";
import { cn } from "@/lib/utils";

type Filter = BlogCategory | "all";

/**
 * Article listing with search and category filters. Everything is derived from
 * `data/blog.ts`, so adding a post publishes it here immediately.
 */
export function BlogIndex() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const map = new Map<BlogCategory, number>();
    for (const post of postsByDate) {
      for (const category of post.categories) {
        map.set(category, (map.get(category) ?? 0) + 1);
      }
    }
    return map;
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();

    return postsByDate.filter((post) => {
      const matchesCategory =
        filter === "all" || post.categories.includes(filter);
      if (!matchesCategory) return false;
      if (term === "") return true;

      const haystack = [post.title, post.excerpt, ...post.tags, ...post.categories]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [filter, query]);

  return (
    <div>
      <div className="flex flex-col gap-5">
        <div className="relative max-w-md">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ash"
            strokeWidth={1.7}
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles, tags or categories"
            className="w-full rounded-full border border-white/12 bg-white/[0.03] py-2.5 pr-4 pl-11 text-[13px] text-bone placeholder:text-ash/50 focus:border-lime/50 focus:bg-white/[0.05] focus:outline-none"
          />
        </div>

        <div
          className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1"
          role="group"
          aria-label="Filter articles by category"
        >
          {(["all", ...blogCategories] as Filter[]).map((category) => {
            const active = filter === category;
            const count =
              category === "all" ? postsByDate.length : (counts.get(category) ?? 0);

            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-[11.5px] whitespace-nowrap transition-colors duration-300",
                  active
                    ? "border-lime bg-lime text-ink"
                    : "border-white/10 text-ash hover:border-white/25 hover:text-bone",
                )}
              >
                {category === "all" ? "All" : category}
                <span
                  className={cn(
                    "ml-1.5 text-[10px]",
                    active ? "text-ink/60" : "text-ash/50",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-[11.5px] text-ash" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
        {filter === "all" ? "" : ` in ${filter}`}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {results.length > 0 ? (
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {results.map((post) => {
            const cover = getBlogCover(post.slug);
            return (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-lime/30 hover:bg-white/[0.04]"
              >
                {cover ? (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-white/8">
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover opacity-85 transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
                    />
                  </div>
                ) : null}

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {post.categories.map((category) => (
                      <span
                        key={category}
                        className="rounded-full border border-lime/25 bg-lime/[0.06] px-2.5 py-1 text-[9.5px] tracking-[0.12em] text-lime uppercase"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-4 text-[1.35rem] leading-tight tracking-[-0.025em]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-ash">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mx-6 mb-6 flex items-center justify-between gap-3 border-t border-white/8 pt-4 text-[11px] text-ash">
                  <span className="flex items-center gap-2">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{readingTime(post)} min read</span>
                  </span>
                  <ArrowUpRight
                    className="size-3.5 text-ash transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    strokeWidth={1.8}
                  />
                </div>
              </Link>
            </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-5 rounded-[1.4rem] border border-dashed border-white/15 p-6">
          <p className="text-[13.5px] text-bone">
            No article matches that search yet.
          </p>
          <p className="mt-1.5 max-w-xl text-[12px] leading-relaxed text-ash">
            Try a different term or clear the category filter. Writing is
            published here as it is finished — nothing is labelled published
            before it exists.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-4 rounded-full border border-white/15 px-4 py-2 text-[12px] text-bone transition-colors hover:border-lime/40 hover:text-lime"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

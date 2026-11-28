"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { useNearViewport } from "@/hooks/useNearViewport";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { GitHubSnapshot } from "@/lib/github";

type State =
  | { status: "loading" }
  | { status: "ready"; data: GitHubSnapshot }
  | { status: "error"; message: string };

function formatRelative(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "unknown";
  const days = Math.floor((Date.now() - date.getTime()) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months <= 1 ? "1 month ago" : `${months} months ago`;
}

/**
 * Real GitHub data from `/api/github`.
 *
 * Nothing is fabricated: repository names, descriptions, primary languages,
 * stars and forks come from the GitHub REST API. When the API is unavailable
 * the panel says so and points at the profile, so the page never breaks.
 */
export function GitHubLive() {
  const sectionRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>({ status: "loading" });
  // The section sits well below the fold on every page that uses it, so its
  // request waits until the reader is close instead of competing with the
  // first load.
  const near = useNearViewport(sectionRef, "600px");

  useEffect(() => {
    if (!near) return;
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/github", {
          signal: controller.signal,
        });
        const data = (await response.json().catch(() => null)) as
          | (GitHubSnapshot & { ok: true })
          | { ok: false; message?: string }
          | null;

        if (!response.ok || !data || !("ok" in data) || !data.ok) {
          setState({
            status: "error",
            message:
              (data && "message" in data && data.message) ||
              "GitHub data is unavailable right now.",
          });
          return;
        }

        setState({ status: "ready", data });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          message:
            error instanceof Error && error.name === "AbortError"
              ? "The request was interrupted."
              : "The GitHub request failed. Check the connection and retry.",
        });
      }
    }

    load();
    return () => controller.abort();
  }, [near]);

  return (
    <section
      ref={sectionRef}
      id="github-live"
      className={cn(shell, sectionPadding, "relative scroll-mt-24")}
    >
      <SectionHeading
        index="07b"
        eyebrow="GitHub · live"
        title={
          <>
            Public work,{" "}
            <span className="text-gradient">read straight from GitHub.</span>
          </>
        }
        description="Repositories, languages and recent activity from Rana's public GitHub profile."
        action={
          <a
            href={profile.links.github.url ?? "https://github.com/userranabilal21"}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12px] text-bone transition-colors hover:border-lime/40 hover:text-lime"
          >
            <GithubIcon className="size-4" />
            @{profile.links.github.username}
            <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
          </a>
        }
      />

      <div className="mt-10">
        {state.status === "loading" ? (
          <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]" aria-busy="true">
            <div className="h-56 animate-pulse rounded-[1.5rem] border border-white/8 bg-white/[0.03]" />
            <div className="grid gap-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="h-[10.5rem] animate-pulse rounded-[1.3rem] border border-white/8 bg-white/[0.03]"
                />
              ))}
            </div>
            <p className="sr-only">Loading GitHub data</p>
          </div>
        ) : null}

        {state.status === "error" ? (
          <div className="flex flex-col gap-4 rounded-[1.4rem] border border-dashed border-white/15 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[13.5px] text-bone">
                Live GitHub data is unavailable right now.
              </p>
              <p className="mt-1.5 max-w-xl text-[12px] leading-relaxed text-ash">
                {state.message} The profile link and the rest of this page keep
                working — the API is rate limited without a token.
              </p>
            </div>
            <a
              href="https://github.com/userranabilal21"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-medium text-ink"
            >
              Open GitHub
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </a>
          </div>
        ) : null}

        {state.status === "ready" ? (
          <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.02] p-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <Image
                    src={state.data.profile.avatarUrl}
                    alt={`${state.data.profile.login} on GitHub`}
                    width={56}
                    height={56}
                    className="size-14 rounded-2xl border border-white/10 object-cover"
                  />
                  <span className="rounded-full border border-lime/25 bg-lime/[0.06] px-2.5 py-1 text-[9px] tracking-[0.14em] text-lime uppercase">
                    Live
                  </span>
                </div>

                <h3 className="mt-4 text-[1.25rem] leading-tight">
                  {state.data.profile.name ?? state.data.profile.login}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-ash">
                  @{state.data.profile.login}
                </p>
                {state.data.profile.bio ? (
                  <p className="mt-3 text-[12.5px] leading-relaxed text-ash">
                    {state.data.profile.bio}
                  </p>
                ) : null}

                <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/8 pt-4">
                  {[
                    { label: "Repos", value: state.data.profile.publicRepos },
                    { label: "Followers", value: state.data.profile.followers },
                    { label: "Listed", value: state.data.repos.length },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="text-[9px] tracking-[0.16em] text-ash/70 uppercase">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-display text-xl leading-none">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href={state.data.profile.htmlUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group mt-6 inline-flex items-center justify-between rounded-xl border border-white/12 px-4 py-3 text-[12.5px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                Open GitHub profile
                <ArrowUpRight
                  className="size-4 text-ash transition-colors group-hover:text-lime"
                  strokeWidth={1.7}
                />
              </a>
            </div>

            <div>
              {state.data.repos.length > 0 ? (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {state.data.repos.map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex h-full flex-col justify-between rounded-[1.3rem] border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-lime/30 hover:bg-white/[0.04]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="truncate font-mono text-[12.5px] text-bone/85">
                              {repo.name}
                            </span>
                            <ArrowUpRight
                              className="size-3.5 shrink-0 text-ash transition-colors group-hover:text-lime"
                              strokeWidth={1.7}
                            />
                          </div>
                          <p className="mt-2.5 line-clamp-3 text-[12px] leading-relaxed text-ash">
                            {repo.description ?? "No description on GitHub."}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/8 pt-3 text-[10.5px] text-ash">
                          <span className="flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-lime/70" />
                            {repo.language ?? "—"}
                          </span>
                          <span className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Star className="size-3" strokeWidth={1.7} />
                              {repo.stars}
                            </span>
                            <span className="flex items-center gap-1">
                              <GitFork className="size-3" strokeWidth={1.7} />
                              {repo.forks}
                            </span>
                          </span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-[1.3rem] border border-dashed border-white/15 p-6">
                  <p className="text-[13px] text-bone/85">
                    No public repositories are listed right now.
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ash">
                    The GitHub API answered successfully and returned none, so
                    nothing is shown rather than placeholder repositories.
                  </p>
                </div>
              )}

              {state.data.languages.length > 0 ? (
                <div className="mt-4 rounded-[1.3rem] border border-white/10 bg-white/[0.02] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                      Primary languages
                    </h3>
                    <span className="text-[10px] text-ash/60">
                      counted per repository
                    </span>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {state.data.languages.map((language) => (
                      <li
                        key={language.name}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-bone/75"
                      >
                        {language.name}
                        <span className="ml-1.5 text-ash/70">×{language.count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <p className="mt-3 text-[11px] leading-relaxed text-ash/60">
                Contribution calendar needs GitHub&apos;s GraphQL API with
                credentials, so it is intentionally omitted rather than faked.
                Updated {formatRelative(state.data.fetchedAt)}.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

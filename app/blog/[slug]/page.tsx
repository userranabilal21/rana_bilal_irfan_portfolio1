import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";
import {
  formatPostDate,
  getBlogCover,
  postsByDate,
  readingTime,
  type BlogBlock,
} from "@/data/blog";
import { shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return postsByDate.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = postsByDate.find((entry) => entry.slug === slug);

  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      tags: post.tags,
      images: getBlogCover(post.slug)
        ? [{ url: getBlogCover(post.slug)!.src }]
        : undefined,
    },
  };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mt-10 text-[1.5rem] leading-tight tracking-[-0.025em]">
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul className="my-5 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-bone/75">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "code":
      return <CodeBlock code={block.code} language={block.language} />;
    default:
      return (
        <p className="my-5 text-[14.5px] leading-[1.8] text-bone/75">{block.text}</p>
      );
  }
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const index = postsByDate.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const post = postsByDate[index];
  const next = postsByDate[index + 1];
  const minutes = readingTime(post);
  const cover = getBlogCover(post.slug);

  return (
    <article className={cn(shell, "relative max-w-[52rem] pt-32 pb-20 sm:pt-36")}>
      <Link
        href="/blog"
        className="group inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-ash uppercase transition-colors hover:text-bone"
      >
        <ArrowLeft
          className="size-3.5 transition-transform group-hover:-translate-x-0.5"
          strokeWidth={1.8}
        />
        All articles
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {post.categories.map((category) => (
          <span
            key={category}
            className="rounded-full border border-lime/25 bg-lime/[0.06] px-2.5 py-1 text-[9.5px] tracking-[0.12em] text-lime uppercase"
          >
            {category}
          </span>
        ))}
      </div>

      <h1 className="mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.02] tracking-[-0.04em]">
        {post.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11.5px] text-ash">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{minutes} min read</span>
        <span aria-hidden="true">·</span>
        <span>Rana Bilal Irfan</span>
      </div>

      {cover ? (
        <figure className="mt-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.3rem] border border-white/10">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(min-width: 1024px) 52rem, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-[10px] tracking-[0.08em] text-ash/70 uppercase">
            Photography via Unsplash
          </figcaption>
        </figure>
      ) : null}

      <div className="mt-10 border-t border-white/10 pt-2">
        {post.blocks.map((block, blockIndex) => (
          <Block key={`${block.type}-${blockIndex}`} block={block} />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-1.5 border-t border-white/10 pt-6">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-ash"
          >
            #{tag}
          </span>
        ))}
      </div>

      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="group mt-8 flex items-center justify-between gap-4 rounded-[1.2rem] border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-lime/30 hover:bg-white/[0.04]"
        >
          <span>
            <span className="text-[9.5px] tracking-[0.2em] text-ash uppercase">
              Next article
            </span>
            <span className="mt-1 block text-[14px] text-bone/85">{next.title}</span>
          </span>
          <ArrowUpRight
            className="size-4 shrink-0 text-ash transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
            strokeWidth={1.8}
          />
        </Link>
      ) : null}
    </article>
  );
}

"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { articles, blogCategories, coverStyles, featuredArticle, type BlogCategory } from "@/data/blog";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

const tag = "inline-flex items-center rounded-full bg-indigo-50 px-2.25 py-0.75 text-12 font-semibold text-indigo-800";
const postCard =
  "flex overflow-hidden rounded-20 border border-slate-200 bg-white text-inherit no-underline transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-hover motion-reduce:hover:translate-y-0";

export function ArticleBrowser() {
  const [category, setCategory] = useState<BlogCategory>("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(6);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) => (category === "All" || a.category === category) && (!q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const showFeatured = category === "All" && !query.trim();
  const shown = results.slice(0, visible);

  return (
    <>
      <section aria-labelledby="resources-page-heading" className="border-b border-slate-200 bg-slate-50">
        <Container className="pt-[clamp(3rem,7vw,5.5rem)] pb-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-160">
              <Eyebrow tone="indigo" className="mb-3.5">
                Resources
              </Eyebrow>
              <h1 id="resources-page-heading" className="m-0 font-display text-page-sm font-semibold leading-105 tracking-tight text-ink">
                Get smarter about your finances.
              </h1>
              <p className="m-0 mt-4 text-18 leading-160 text-slate-600">Guides, checklists and playbooks from 250+ finance experts.</p>
            </div>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative w-full flex-[0_1_380px]">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search aria-hidden="true" size={18} strokeWidth={1.75} className="absolute top-3.75 left-3.5 text-slate-500" />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(6);
                }}
                className="box-border min-h-12 w-full rounded-12 border border-slate-300 bg-white pr-3.5 pl-10.5 text-16 text-ink placeholder:text-slate-500"
              />
            </form>
          </div>
          <div role="group" aria-label="Filter by category" className="mt-8 flex gap-2 overflow-x-auto pb-1">
            {blogCategories.map((c) => {
              const on = c === category;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setCategory(c);
                    setVisible(6);
                  }}
                  className={cn(
                    "min-h-11 flex-none rounded-full border px-4 text-14 font-semibold transition-colors",
                    on ? "border-ink bg-ink text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400",
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-label="Articles">
        <Container className="pt-12 pb-[clamp(4rem,9vw,7rem)]">
          {showFeatured && (
            <Link href={featuredArticle.href} className={cn(postCard, "mb-8 flex-row flex-wrap")}>
              <div
                aria-hidden="true"
                className="box-border flex min-h-75 flex-[1_1_420px] items-center justify-center bg-ink-800 p-8"
              >
                <div className="flex w-[78%] flex-col gap-2.5 rounded-14 bg-white p-4.5">
                  <div className="flex justify-between text-12 text-slate-500">
                    <span>Series A readiness</span>
                    <span className="font-semibold text-emerald-700">6 of 8 ready</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-indigo-50">
                    <div className="h-full w-3/4 bg-indigo-600" />
                  </div>
                  <span className="h-2 w-4/5 rounded-4 bg-slate-200" />
                  <span className="h-2 w-[64%] rounded-4 bg-slate-200" />
                  <span className="h-2 w-[72%] rounded-4 bg-slate-200" />
                </div>
              </div>
              <div className="flex flex-[1_1_380px] flex-col justify-center gap-3.5 p-[clamp(1.5rem,4vw,2.75rem)]">
                <div className="flex items-center gap-2.5">
                  <span className={tag}>Featured guide</span>
                  <span className="text-13 text-slate-500">{featuredArticle.readTime}</span>
                </div>
                <h2 className="m-0 font-display text-h2-blog font-semibold leading-115 tracking-snug text-ink">{featuredArticle.title}</h2>
                <p className="m-0 text-16 leading-160 text-slate-600">{featuredArticle.excerpt}</p>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 items-center justify-center rounded-full bg-indigo-100 text-12 font-bold text-indigo-800"
                  >
                    —
                  </span>
                  <span className="text-13 text-slate-500">
                    <strong className="text-ink">[Author name]</strong> · [Date]
                  </span>
                </div>
              </div>
            </Link>
          )}

          <p aria-live="polite" className="sr-only">
            {results.length} {results.length === 1 ? "article" : "articles"} found
          </p>

          {shown.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-6 p-0">
              {shown.map((post) => {
                const cover = coverStyles[post.cover];
                return (
                  <li key={post.slug}>
                    <Link href={post.href} className={cn(postCard, "h-full flex-col")}>
                      <div aria-hidden="true" className={cn("flex h-45 items-center justify-center", cover.bg)}>
                        <div className="flex w-3/5 flex-col gap-2 rounded-12 bg-white p-3.5 shadow-mini">
                          <span className={cn("h-2 w-[46%] rounded-4", cover.accent)} />
                          <span className="h-1.5 w-[90%] rounded-4 bg-slate-200" />
                          <span className="h-1.5 w-[70%] rounded-4 bg-slate-200" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2.5 px-5.5 pt-5 pb-6">
                        <div className="flex items-center gap-2.5">
                          <span className={tag}>{post.category}</span>
                          <span className="text-13 text-slate-500">{post.readTime}</span>
                        </div>
                        <h3 className="m-0 font-display text-20 font-semibold leading-130 text-ink">{post.title}</h3>
                        <p className="m-0 text-15 leading-160 text-slate-600">{post.excerpt}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="m-0 py-12 text-center text-16 leading-160 text-slate-600">
              No articles match yet. Try another search or category.
            </p>
          )}

          <div className="mt-10 flex justify-center">
            {visible < results.length ? (
              <button
                type="button"
                onClick={() => setVisible((v) => v + 6)}
                className="min-h-12 rounded-12 border border-slate-300 bg-white px-5.5 font-semibold text-ink hover:border-slate-400"
              >
                Load more articles
              </button>
            ) : (
              results.length > 0 && <p className="m-0 text-14 text-slate-500">You’ve reached the end. More guides are on the way.</p>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

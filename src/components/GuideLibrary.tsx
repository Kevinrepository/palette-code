import { useMemo, useState } from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { GUIDE_ARTICLES, GUIDE_CATEGORIES, GuideCategory } from '../data/editorial';
import { MainTab } from '../types/color';

interface GuideLibraryProps {
  onOpenTool: (route: MainTab, presetColors?: string[]) => void;
  onCopy: (text: string, label: string) => Promise<boolean>;
}

export function GuideLibrary({ onOpenTool, onCopy }: GuideLibraryProps) {
  const [category, setCategory] = useState<GuideCategory>('all');

  const filteredArticles = useMemo(() => {
    if (category === 'all') return GUIDE_ARTICLES;
    return GUIDE_ARTICLES.filter((a) => a.category === category);
  }, [category]);

  const scrollToArticle = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-10">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-neutral-200/70 dark:bg-[#1B1D22] overflow-x-auto">
          {GUIDE_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === cat.value
                  ? 'bg-white dark:bg-[#2A2E36] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">
          총 {filteredArticles.length}편의 실무 가이드
        </span>
      </div>

      {/* Main Content + Desktop Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sticky TOC */}
        <aside
          aria-label="가이드 목차"
          className="hidden lg:block lg:col-span-3 sticky top-24 space-y-3"
        >
          <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
            이 페이지의 목차
          </p>
          <nav className="space-y-2 border-t border-neutral-200 dark:border-neutral-800 pt-3">
            {filteredArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => scrollToArticle(article.id)}
                className="block w-full text-left text-xs leading-snug text-neutral-600 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer py-1"
              >
                <span className="font-mono text-neutral-400 mr-1.5 tabular-nums">
                  {article.number}.
                </span>
                {article.title}
              </button>
            ))}
          </nav>
        </aside>

        {/* Full Editorial Articles */}
        <div className="lg:col-span-9 divide-y divide-neutral-200 dark:divide-neutral-800">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              id={article.id}
              className="py-10 first:pt-0 space-y-6 scroll-mt-24"
            >
              <header className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-mono tabular-nums">{article.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readingTime}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">수정 {article.updatedAt}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5] leading-snug">
                  {article.title}
                </h2>

                <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-3xl">
                  {article.summary}
                </p>

                {article.swatches && (
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <div className="flex h-7 w-28 rounded-md overflow-hidden border border-neutral-200 dark:border-neutral-700 shrink-0">
                      {article.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="flex-1 h-full"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {article.swatches.join(' · ')}
                    </span>
                  </div>
                )}
              </header>

              {/* Article Sections */}
              <div className="space-y-6 max-w-3xl">
                {article.sections.map((section) => (
                  <div key={section.heading} className="space-y-3">
                    <h3 className="font-display text-lg font-bold text-[#17181B] dark:text-[#F2F3F5]">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((p, i) => (
                      <p
                        key={i}
                        className="text-sm sm:text-[15px] leading-[1.75] text-neutral-600 dark:text-neutral-400"
                      >
                        {p}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-1.5 pl-5 list-disc text-sm sm:text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {section.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}

                    {section.table && (
                      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[460px]">
                          <thead>
                            <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                              {section.table.headers.map((h) => (
                                <th key={h} className="py-3 px-4">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-sm">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-3 px-4 ${
                                      cIdx === 0
                                        ? 'font-semibold text-[#17181B] dark:text-[#F2F3F5] whitespace-nowrap'
                                        : 'text-neutral-600 dark:text-neutral-400'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {section.code && (
                      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden">
                        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                            CSS 예시
                          </span>
                          <button
                            type="button"
                            onClick={() => onCopy(section.code!, '예시 코드 복사됨')}
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:text-[#17181B] dark:hover:text-[#F2F3F5] cursor-pointer"
                          >
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>복사</span>
                          </button>
                        </div>
                        <pre className="p-4 font-mono text-[13px] leading-relaxed text-[#17181B] dark:text-[#E5E7EB] bg-[#FAF9F7] dark:bg-[#141619] overflow-x-auto">
                          <code>{section.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {article.relatedTool && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenTool(article.relatedTool!.route, article.relatedTool!.presetColors)
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5] border-b border-[#17181B] dark:border-[#F2F3F5] pb-0.5 hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    <span>{article.relatedTool.label}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

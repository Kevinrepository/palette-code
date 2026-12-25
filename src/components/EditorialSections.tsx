import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, GUIDE_ARTICLES } from '../data/editorial';
import { MainTab } from '../types/color';

interface EditorialSectionsProps {
  onNavigate: (route: MainTab, anchorId?: string) => void;
}

export function EditorialSections({ onNavigate }: EditorialSectionsProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="space-y-20">
      {/* Concise Guide Index (avoids duplicate full text with /guide) */}
      <section
        id="color-guide"
        aria-labelledby="color-guide-heading"
        className="pt-16 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
              실무 컬러 가이드
            </p>
            <h2
              id="color-guide-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5]"
            >
              색상 선택부터 CSS 적용까지, 핵심 원칙 모아보기
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5] border-b border-[#17181B] dark:border-[#F2F3F5] pb-0.5 hover:opacity-75 transition-opacity self-start sm:self-auto shrink-0 cursor-pointer"
          >
            <span>전체 가이드 읽기</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDE_ARTICLES.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onNavigate('guide', article.id)}
              className="text-left p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-mono tabular-nums">{article.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="font-display text-base font-bold text-[#17181B] dark:text-[#F2F3F5] leading-snug group-hover:underline underline-offset-4">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-3">
                  {article.summary}
                </p>
              </div>

              {article.swatches && (
                <div className="flex h-4 w-20 rounded overflow-hidden border border-neutral-200 dark:border-neutral-700">
                  {article.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="flex-1 h-full"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="pt-16 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              자주 묻는 질문
            </p>
            <h2
              id="faq-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5]"
            >
              FAQ
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
              상업적 이용 범위, 데이터 보관 방식, 브라우저 호환성 등 자주 궁금해하시는 내용을 확인하세요.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-[15px] font-semibold text-[#17181B] dark:text-[#F2F3F5] group-hover:opacity-80 transition-opacity">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

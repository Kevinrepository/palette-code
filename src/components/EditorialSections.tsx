import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, GUIDE_ARTICLES } from '../data/editorial';

export function EditorialSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="space-y-20">
      {/* Color Design Guide Section (Essential original value content for SEO & AdSense) */}
      <section
        id="color-guide"
        aria-labelledby="color-guide-heading"
        className="pt-16 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-20"
      >
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
            실무 컬러 가이드
          </p>
          <h2
            id="color-guide-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5]"
          >
            보기 편하고 일관된 웹 색상을 설계하는 4가지 기준
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 mt-3">
            아름다운 팔레트를 고르는 것만큼 중요한 것은 실제 인터페이스에서의 비율과 가독성입니다. 프론트엔드 개발과 UI 디자인 현장에서 바로 활용할 수 있는 핵심 원칙을 정리했습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {GUIDE_ARTICLES.map((article) => (
            <article key={article.id} className="space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-neutral-400 dark:text-neutral-500 tabular-nums">
                  {article.number}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#17181B] dark:text-[#F2F3F5]">
                  {article.title}
                </h3>
              </div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {article.summary}
              </p>
              <div className="space-y-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {article.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {article.swatches && (
                <div className="pt-2 flex items-center gap-4">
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

              {article.codeSample && (
                <pre className="mt-2 p-3.5 rounded-lg bg-white dark:bg-[#1B1D22] border border-neutral-200 dark:border-neutral-800 font-mono text-xs leading-relaxed text-[#17181B] dark:text-[#E5E7EB] overflow-x-auto">
                  <code>{article.codeSample}</code>
                </pre>
              )}
            </article>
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

import Link from "next/link";
import type { BlogPost } from "@/lib/content";
import { partitionContent } from "./partition-content";
import styles from "./editorial.module.css";
import { Clauses } from "@/components/clauses";
import { clauseHeadingsInHtml } from "@/lib/cjk-clauses";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Taipei",
  });
}

import editorialExtrasData from "./editorial-extras.json";

interface EditorialExtra {
  /** 標題斷行：依序每一項為一行，合起來需與 post.title 相同 */
  titleLines?: string[];
  /** 摘要斷行：規則同 titleLines，合起來需與 post.excerpt 相同 */
  excerptLines?: string[];
  insight?: string;
  compare?: {
    title: string;
    items: Array<{ mark: string; heading: string; desc: string }>;
  };
  featuredSourceUrls?: string[];
  relatedLinks?: Array<{ title: string; url: string; desc: string }>;
  /** 封面圖出處：整張引用外部圖片時必填 */
  coverCredit?: { author: string; sourceName: string; sourceUrl: string; license: string; licenseUrl?: string };
}

const EDITORIAL_EXTRAS = editorialExtrasData as Record<string, EditorialExtra>;

export function BlogContent({ post }: { post: BlogPost }) {
  const article = post.content ? partitionContent(post.content) : null;
  const dateLabel = post.published_at ? formatDate(post.published_at) : "";
  const extras = EDITORIAL_EXTRAS[post.slug];
  const hasSections = article ? article.sections.length > 0 : false;

  return (
    <div className={styles.page}>
      <article>
        <header className={styles.hero}>
          <div className={styles["hero-inner"]}>
            <p className={styles.overline}>HUAYI / BUSINESS INSIGHTS</p>
            <h1>
              {extras?.titleLines && extras.titleLines.join("") === post.title
                ? extras.titleLines.map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))
                : <Clauses text={post.title} />}
            </h1>
            {post.excerpt && (
              <p className={styles.dek}>
                {extras?.excerptLines && extras.excerptLines.join("") === post.excerpt
                  ? extras.excerptLines.map((line, i) => (
                      <span key={i}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))
                  : <Clauses text={post.excerpt} />}
              </p>
            )}
            <div className={styles.meta}>
              <span className={styles.pill}>{post.category}</span>
              {dateLabel && <span>{dateLabel}</span>}
              <span aria-hidden="true">／</span>
              <span>{post.author || "華翼品牌策略"}</span>
            </div>
            {post.cover_image && (
              <figure className={styles["hero-cover"]}>
                <img src={post.cover_image} alt={post.title} loading="eager" decoding="async" />
                {extras?.coverCredit && (
                  <figcaption className={styles["cover-credit"]}>
                    圖片出處：{extras.coverCredit.author}／
                    <a href={extras.coverCredit.sourceUrl} target="_blank" rel="noopener noreferrer">{extras.coverCredit.sourceName}</a>
                    ，{extras.coverCredit.licenseUrl
                      ? <a href={extras.coverCredit.licenseUrl} target="_blank" rel="noopener noreferrer">{extras.coverCredit.license}</a>
                      : extras.coverCredit.license}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </header>

        <div className={hasSections ? styles["body-grid"] : styles["body-single"]}>
          {hasSections && article && (
            <aside className={styles.rail} aria-label="文章章節導覽">
              <p className={styles["rail-label"]}>IN THIS ARTICLE</p>
              <nav>
                {article.sections.map((label, i) => (
                  <a key={i} href={`#section-${i + 1}`}>{label}</a>
                ))}
              </nav>
            </aside>
          )}

          <div className={styles.content}>
            {article && (
              <>
                <div className={styles["lead-rule"]} aria-hidden="true" />
                <div className={styles.intro} dangerouslySetInnerHTML={{ __html: clauseHeadingsInHtml(article.intro) }} />

                {extras?.insight && (
                  <aside className={styles.insight} aria-label="本篇核心觀點">
                    <p className={styles["insight-label"]}>本篇核心觀點</p>
                    <p>{extras.insight}</p>
                  </aside>
                )}

                <div className={styles.prose} dangerouslySetInnerHTML={{ __html: clauseHeadingsInHtml(article.firstChapter) }} />

                {extras?.compare && (
                  <aside className={styles.compare} aria-label={extras.compare.title}>
                    <p className={styles["compare-title"]}>{extras.compare.title}</p>
                    <div className={styles["compare-grid"]}>
                      {extras.compare.items.map((item) => (
                        <div key={item.mark} className={styles["compare-item"]}>
                          <p className={styles.mark}>{item.mark}</p>
                          <h3>{item.heading}</h3>
                          <p>{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </aside>
                )}

                {article.laterChapters && (
                  <div className={styles.prose} dangerouslySetInnerHTML={{ __html: clauseHeadingsInHtml(article.laterChapters) }} />
                )}
              </>
            )}

            {post.faq && post.faq.length > 0 && (
              <section className={styles.faq} aria-labelledby="faq-title">
                <h2 id="faq-title">常見問題</h2>
                {post.faq.map((item) => (
                  <details key={item.question}>
                    <summary><span><Clauses text={item.question} /></span></summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </section>
            )}

            {extras?.relatedLinks && extras.relatedLinks.length > 0 && (
              <section className={styles.related} aria-label="延伸閱讀">
                <p className={styles["related-label"]}>延伸閱讀｜華翼品牌策略</p>
                {extras.relatedLinks.map((link) => (
                  <Link key={link.url} href={link.url} className={styles["related-item"]}>
                    <span className={styles["related-title"]}>{link.title}</span>
                    <span className={styles["related-desc"]}>{link.desc}</span>
                  </Link>
                ))}
              </section>
            )}

            {(() => {
              const featured = extras?.featuredSourceUrls;
              const allSources = post.sources && post.sources.length > 0 ? post.sources : null;
              const displaySources = allSources && featured && featured.length > 0
                ? allSources.filter((s) => featured.includes(s.url))
                : allSources;

              if (!displaySources && !article?.sourcesContent) return null;

              const count = displaySources ? displaySources.length : 0;

              return displaySources ? (
                <details className={styles["sources-collapsible"]}>
                  <summary>資料依據與查證來源（{count}）</summary>
                  <div className={styles["sources-body"]}>
                    <ol>
                      {displaySources.map((s) => (
                        <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>
                      ))}
                    </ol>
                  </div>
                </details>
              ) : (
                <details className={styles["sources-collapsible"]}>
                  <summary>資料依據與查證來源</summary>
                  <div className={styles["sources-body"]} dangerouslySetInnerHTML={{ __html: article!.sourcesContent }} />
                </details>
              );
            })()}

            {article?.ctaContent ? (
              <section className={styles.cta} aria-label="聯絡華翼">
                <p className={styles["cta-label"]}>HUAYI / ADVISORY</p>
                <div dangerouslySetInnerHTML={{ __html: article.ctaContent }} />
              </section>
            ) : null}

            <div className={styles.endline}>
              <Link href="/blog">← 返回觀點</Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

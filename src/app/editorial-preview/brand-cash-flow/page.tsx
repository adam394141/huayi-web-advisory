import type { Metadata } from "next";
import Link from "next/link";
import { partitionContent } from "@/app/blog/[slug]/partition-content";
import { cleanContent } from "@/lib/content-safety";
import styles from "@/app/blog/[slug]/editorial.module.css";
import editorialExtrasData from "@/app/blog/[slug]/editorial-extras.json";
import { readFileSync } from "fs";
import { join } from "path";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "HUAYI Editorial 2.0｜品牌與現金流文章預覽",
  description: "好品牌讓錢先進來 — 草稿預覽",
  robots: { index: false, follow: false },
};

interface EditorialExtra {
  insight?: string;
  relatedLinks?: Array<{ title: string; url: string; desc: string }>;
}
const EXTRAS = (editorialExtrasData as Record<string, EditorialExtra>)["brand-cash-flow"];

const MOCK_POST = {
  title: "好品牌讓錢先進來：從 Costco 看品牌定位如何決定企業現金流",
  slug: "brand-cash-flow",
  excerpt: "品牌不只是花錢的事，也決定錢什麼時候進來、用誰的條件進來。從代工票期、Costco 會員預收到健豪印刷的儲值制，看中小企業如何用品牌定位改善現金流。",
  category: "品牌策略",
  author: "華翼品牌策略",
  cover_image: "/blog/brand-cash-flow/brand-cash-flow-cover.webp",
  published_at: "2026-11-30T21:00:00+08:00",
};

function getContent(): string {
  const filePath = join(process.cwd(), "public/blog/brand-cash-flow/content.html");
  const raw = readFileSync(filePath, "utf-8");
  return cleanContent(raw);
}

export default function BrandCashFlowPreview() {
  const content = getContent();
  const article = partitionContent(content);
  const hasSections = article.sections.length > 0;

  const dateLabel = new Date(MOCK_POST.published_at).toLocaleDateString("zh-TW", {
    year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Taipei",
  });

  return (
    <div className={styles.page}>
      <div style={{ background: "#FEF3D9", color: "#71511B", padding: "11px 24px", textAlign: "center", fontSize: "13px", borderBottom: "1px solid #EBCB80" }}>
        草稿預覽 — 尚未發布，僅供 Adam 審核
      </div>
      <article>
        <header className={styles.hero}>
          <div className={styles["hero-inner"]}>
            <p className={styles.overline}>HUAYI / BUSINESS INSIGHTS</p>
            <h1>好品牌讓錢先進來：<br />從 Costco 看品牌定位如何決定企業現金流</h1>
            <p className={styles.dek}>{MOCK_POST.excerpt}</p>
            <div className={styles.meta}>
              <span className={styles.pill}>{MOCK_POST.category}</span>
              <span>{dateLabel}</span>
              <span aria-hidden="true">／</span>
              <span>{MOCK_POST.author}</span>
            </div>
            <figure className={styles["hero-cover"]}>
              <img src={MOCK_POST.cover_image} alt="傳產工廠老闆在包裝線旁端詳產品包裝盒" loading="eager" decoding="async" />
            </figure>
          </div>
        </header>

        <div className={hasSections ? styles["body-grid"] : styles["body-single"]}>
          {hasSections && (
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
            <div className={styles["lead-rule"]} aria-hidden="true" />
            <div className={styles.intro} dangerouslySetInnerHTML={{ __html: article.intro }} />

            {EXTRAS?.insight && (
              <aside className={styles.insight} aria-label="本篇核心觀點">
                <p className={styles["insight-label"]}>本篇核心觀點</p>
                <p>{EXTRAS.insight}</p>
              </aside>
            )}

            <div className={styles.prose} dangerouslySetInnerHTML={{ __html: article.firstChapter }} />

            {article.laterChapters && (
              <div className={styles.prose} dangerouslySetInnerHTML={{ __html: article.laterChapters }} />
            )}

            {EXTRAS?.relatedLinks && EXTRAS.relatedLinks.length > 0 && (
              <section className={styles.related} aria-label="延伸閱讀">
                <p className={styles["related-label"]}>延伸閱讀｜華翼品牌策略</p>
                {EXTRAS.relatedLinks.map((link) => (
                  <Link key={link.url} href={link.url} className={styles["related-item"]}>
                    <span className={styles["related-title"]}>{link.title}</span>
                    <span className={styles["related-desc"]}>{link.desc}</span>
                  </Link>
                ))}
              </section>
            )}

            {article.ctaContent && (
              <section className={styles.cta} aria-label="聯絡華翼">
                <p className={styles["cta-label"]}>HUAYI / ADVISORY</p>
                <div dangerouslySetInnerHTML={{ __html: article.ctaContent }} />
              </section>
            )}

            <div className={styles.endline}>
              <Link href="/blog">← 返回觀點</Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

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
  faq: [
    { question: "品牌和現金流有什麼關係？", answer: "品牌會影響顧客願不願意付原價、先付款和再回購，這些都直接決定錢什麼時候進帳。定位清楚的品牌，比較能談訂金、預收與付款條件。" },
    { question: "為什麼代工廠的現金流常常比較緊？", answer: "代工廠要先備料、先生產，貨款卻要等驗收和票期；加上品牌客戶有很多家代工廠可以選，降價、延長票期等條件往往由對方決定。" },
    { question: "Costco 為什麼要先收會員費？", answer: "會員費在顧客還沒買任何東西前就入帳，讓好市多可以把商品毛利壓低，賺錢重心放在顧客願意預付的信任。以 2025 財年來看，會員費收入約 53 億美元，商品毛利率約 11%。" },
    { question: "代工廠也能預收貨款嗎？", answer: "可以，前提是定位清楚、規則標準化。像健豪印刷提供直接付現與會員帳戶儲值兩種方式，儲值價格較低、有餘額才能扣款開印，等於用價差換到預收款。" },
    { question: "代工轉自有品牌，現金流為什麼會先變差？", answer: "因為設計、包材、庫存、廣告都要先付，而市場回應需要時間。建議保留代工本業、分清楚投資與消耗，並先用預購或小批試賣驗證。" },
    { question: "中小企業可以怎麼學 Costco 的預收模式？", answer: "不必做會員制，可以從訂金、預購、年度維護合約或儲值方案開始，前提是顧客信任你會履約。" },
    { question: "品牌支出怎麼判斷是投資還是消耗？", answer: "能累積、能對應到定價、預收、回購或產品聚焦其中一項的是投資；花完就沒、也沒有追蹤的是消耗。" },
  ],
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

            {MOCK_POST.faq && MOCK_POST.faq.length > 0 && (
              <section className={styles.faq} aria-labelledby="faq-title">
                <h2 id="faq-title">常見問題</h2>
                {MOCK_POST.faq.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </section>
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

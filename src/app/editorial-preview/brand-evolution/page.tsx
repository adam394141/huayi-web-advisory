import type { Metadata } from "next";
import { readFileSync } from "fs";
import { join } from "path";
import type { BlogPost } from "@/lib/content";
import { cleanContent } from "@/lib/content-safety";
import { BlogContent } from "@/app/blog/[slug]/blog-content";

// 草稿預覽：用正式文章頁的同一個元件呈現，內容來自 public/blog/brand-evolution/content.html
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "草稿預覽｜企業會長大，品牌也要跟著進化",
  robots: { index: false, follow: false },
};

const FAQ = [
  { question: "企業什麼時候該重新檢視品牌？", answer: "當企業做的事情改變、接班世代交替、主要客群或通路改變，或開始陷入價格戰時，都是重新檢視品牌的好時機。如果現在的品牌已經說不清楚企業是誰，就值得重新思考。" },
  { question: "品牌升級就是換一個新 Logo 嗎？", answer: "不是。品牌有三層：定位、說法與視覺。Logo 屬於最外層的視覺，應該先釐清定位、決定怎麼說，最後才調整視覺，否則容易變成外表換新、內容還是舊的。" },
  { question: "換商標會不會讓老客人認不出來？", answer: "關鍵在於分清楚哪些要留、哪些要換。保留品牌名稱的核心與讓客人信任的元素，只調整字體、配色與表現方式，老客人通常還是認得出來。" },
  { question: "二代接班時，品牌要跟著改嗎？", answer: "不一定要大改，但接班是重新定義企業最好的時機。建議先和上一代盤點值得保留的信任，再說清楚新階段的定位，最後分階段調整。" },
];

export default function BrandEvolutionPreview() {
  const raw = readFileSync(join(process.cwd(), "public/blog/brand-evolution/content.html"), "utf-8");
  const post: BlogPost = {
    id: "preview",
    title: "企業會長大，品牌也要跟著進化：從一面商標牆，看品牌該留下什麼、換掉什麼",
    slug: "brand-evolution",
    excerpt: "企業會長大，品牌也要跟著進化。從一面老字號企業的商標牆出發，談企業在業務轉變、二代接班與市場改變時，品牌該留下什麼、換掉什麼，以及品牌進化的正確順序。",
    content: cleanContent(raw),
    category: "品牌策略",
    cover_image: "/blog/brand-evolution/brand-evolution-cover-process.webp",
    author: "華翼品牌策略",
    faq: FAQ,
    status: "draft",
    published_at: "2026-12-08T12:00:00+08:00",
    created_at: "2026-12-05T00:00:00+08:00",
    updated_at: "2026-12-06T00:00:00+08:00",
  };
  return (
    <>
      <div style={{ background: "#FEF3D9", color: "#71511B", padding: "11px 24px", textAlign: "center", fontSize: "13px", borderBottom: "1px solid #EBCB80" }}>
        草稿預覽 — 尚未發布，僅供 Adam 審核
      </div>
      <BlogContent post={post} />
    </>
  );
}

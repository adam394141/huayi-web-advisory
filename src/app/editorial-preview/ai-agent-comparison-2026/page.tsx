import type { Metadata } from "next";
import { readFileSync } from "fs";
import { join } from "path";
import { BlogContent } from "@/app/blog/[slug]/blog-content";
import { cleanContent } from "@/lib/content-safety";
import type { BlogPost } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "HUAYI Editorial 2.0｜AI Agent 比較文章預覽",
  description: "5 大個人 AI Agent 比較 — 草稿預覽",
  robots: { index: false, follow: false },
};

const DIR = "public/blog/ai-agent-comparison-2026";

function getPost(): BlogPost {
  const meta = JSON.parse(readFileSync(join(process.cwd(), DIR, "post.json"), "utf-8"));
  const content = cleanContent(readFileSync(join(process.cwd(), DIR, "content.html"), "utf-8"));
  return {
    id: "preview",
    status: "draft",
    created_at: meta.published_at,
    updated_at: meta.published_at,
    ...meta,
    content,
  } as BlogPost;
}

export default function AiAgentComparisonPreview() {
  const post = getPost();
  return (
    <>
      <div style={{ background: "#FEF3D9", color: "#71511B", padding: "11px 24px", textAlign: "center", fontSize: "13px", borderBottom: "1px solid #EBCB80" }}>
        草稿預覽 — 尚未發布，僅供 Adam 審核
      </div>
      <BlogContent post={post} />
    </>
  );
}

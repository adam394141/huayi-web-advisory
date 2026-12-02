/**
 * 中文標題／摘要斷行：把文字切成「以標點結尾的語句」，每段設 inline-block，
 * 讓瀏覽器只會在標點後換行，不會把「創業 / 楷模」這種詞切開。
 * 單段若比一行還長，只會在詞與詞之間換行（Intl.Segmenter 斷詞 + <wbr>），不會溢出。
 */
const BREAK_AFTER = /([，。；：！？｜、」』）】]+)/;

export function splitClauses(text: string): string[] {
  const parts = text.split(BREAK_AFTER);
  const out: string[] = [];
  for (let i = 0; i < parts.length; i += 2) {
    const chunk = parts[i] + (parts[i + 1] ?? "");
    if (chunk) out.push(chunk);
  }
  return out;
}

/** 語句內再切成詞（ICU 中文詞典），供 <wbr> 斷點使用；搭配 CSS word-break: keep-all。 */
const segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl
  ? new Intl.Segmenter("zh-Hant", { granularity: "word" })
  : null;

export function splitWords(clause: string): string[] {
  if (!segmenter) return [clause];
  const words = Array.from(segmenter.segment(clause), (x) => x.segment);
  // 標點黏在前一個詞後面，避免行首出現逗號
  const out: string[] = [];
  for (const w of words) {
    if (out.length && /^[，。；：！？｜、」』）】]+$/.test(w)) out[out.length - 1] += w;
    else out.push(w);
  }
  return out;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** 文章 HTML 內的 h2／h3（純文字者）套用同樣斷行。含其他標籤的標題保持原樣。 */
export function clauseHeadingsInHtml(html: string): string {
  return html.replace(/<(h[23])([^>]*)>([^<]+)<\/\1>/g, (_m, tag: string, attrs: string, inner: string) => {
    const decoded = inner.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    const spans = splitClauses(decoded)
      .map((c) => `<span class="clause">${splitWords(c).map(escapeHtml).join("<wbr>")}</span>`)
      .join("");
    return `<${tag}${attrs}>${spans}</${tag}>`;
  });
}

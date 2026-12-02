import { test } from "node:test";
import assert from "node:assert/strict";
import { splitClauses, splitWords, clauseHeadingsInHtml } from "../src/lib/cjk-clauses";

test("splits after full-width punctuation and keeps the mark", () => {
  assert.deepEqual(splitClauses("華翼獲選2026年勞動部微型創業楷模，這份肯定對我們意義重大"), [
    "華翼獲選2026年勞動部微型創業楷模，",
    "這份肯定對我們意義重大",
  ]);
  assert.deepEqual(splitClauses("A。B，C"), ["A。", "B，", "C"]);
  assert.deepEqual(splitClauses("沒有標點"), ["沒有標點"]);
  assert.equal(splitClauses("一，二。三").join(""), "一，二。三");
});

test("wraps plain-text h2/h3 only", () => {
  assert.equal(
    clauseHeadingsInHtml('<h2 id="x">甲，乙</h2><p>丙，丁</p>'),
    '<h2 id="x"><span class="clause">甲，</span><span class="clause">乙</span></h2><p>丙，丁</p>',
  );
  const withTag = "<h3>甲<strong>乙</strong></h3>";
  assert.equal(clauseHeadingsInHtml(withTag), withTag);
  const out = clauseHeadingsInHtml("<h2>A &amp; B，C</h2>");
  assert.ok(out.includes("&amp;") && !out.includes("<h2>A &"), out);
  assert.equal(out.replace(/<[^>]+>/g, ""), "A &amp; B，C");
});

test("splitWords keeps words whole and punctuation attached", () => {
  const w = splitWords("華翼獲選2026年勞動部微型創業楷模，");
  assert.equal(w.join(""), "華翼獲選2026年勞動部微型創業楷模，");
  assert.ok(w.includes("勞動"), w.join("|"));
  assert.ok(w[w.length - 1].endsWith("，"));
});

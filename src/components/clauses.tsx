import { Fragment } from "react";
import { splitClauses, splitWords } from "@/lib/cjk-clauses";

/** 只在標點後換行的中文文字；長句在詞與詞之間換行。用於標題、摘要等短文字。 */
export function Clauses({ text }: { text: string }) {
  return (
    <>
      {splitClauses(text).map((c, i) => (
        <span key={i} className="clause">
          {splitWords(c).map((w, j) => (
            <Fragment key={j}>
              {j > 0 && <wbr />}
              {w}
            </Fragment>
          ))}
        </span>
      ))}
    </>
  );
}

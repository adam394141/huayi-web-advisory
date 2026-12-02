"use client";

import { useEffect, useRef, useState } from "react";
import { shouldAnimate } from "@/lib/motion";
import { Clauses } from "@/components/clauses";

/**
 * 顧問方法：三階段流程 + 終點「團隊獨立運作」。
 * 捲入畫面時：金線由左往右推進，依序點亮三個節點與卡片，最後亮起終點；之後一顆光點沿金線循環。
 * 純 HTML/CSS + IntersectionObserver，無外部套件。預設渲染完成狀態，減少動態時直接顯示。
 */
type Step = { title: string; en: string; desc: string; points: string[] };

const ICONS = [
  // 診斷：放大鏡
  <g key="d"><circle cx="22" cy="22" r="11" /><path d="m30 30 9 9" /></g>,
  // 策略：藍圖格
  <g key="s"><rect x="10" y="12" width="28" height="24" rx="2" /><path d="M10 22h28M24 12v24" /></g>,
  // 執行：勾
  <g key="e"><path d="m12 25 8 8 16-18" /></g>,
];

export function MethodDiagram({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "armed" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldAnimate() || !("IntersectionObserver" in window)) return;
    const arm = requestAnimationFrame(() => setState("armed"));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => { cancelAnimationFrame(arm); observer.disconnect(); };
  }, []);

  return (
    <div ref={ref} data-state={state} className="method">
      <div className="method-board">
        <div className="method-track" aria-hidden="true">
          <span className="method-track-fill" />
          <span className="method-comet" />
        </div>

        <ol className="method-steps">
          {steps.map((step, i) => (
            <li key={step.title} className="method-step" style={{ ["--n" as string]: i }}>
              <div className="method-node" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[i]}
                </svg>
              </div>
              <div className="method-card">
                <p className="method-num">{String(i + 1).padStart(2, "0")}</p>
                <p className="method-en">{step.en}</p>
                <h3 className="method-title">{step.title}</h3>
                <p className="method-desc"><Clauses text={step.desc} /></p>
                <ul className="method-points">
                  {step.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="method-goal">
          <span className="method-goal-dot" aria-hidden="true" />
          <p>
            <span className="method-goal-label">GOAL</span>
            團隊能獨立運作，華翼建好就撤場
          </p>
        </div>
      </div>
    </div>
  );
}
